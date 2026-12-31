# 随附的离线街区工具

从空项目建城先用[独立建城](studio.md)的 `assets/studio/`。下面地理工具适用于两种运行时。构建与地理检查只依赖 Python 3 标准库。new 默认先检查并补装 [NB3 子技能](nb3.md)，完全离线初始化加 --offline。把 `SKILL` 设为包含当前 SKILL.md 的绝对目录。脚本把项目中的模块和计划编译为内联的 `index.html`，可直接打开。只改项目副本。重复构建会替换带生成标记的 index.html。自定义界面改 `shell.html`。新增依赖需相应修改打包方式。

```sh
python3 "$SKILL/scripts/atlas.py" new ./city
python3 "$SKILL/scripts/atlas.py" project ./anchors.json --span 1300 --plan > ./layout-draft.json
python3 "$SKILL/scripts/atlas.py" check ./city
python3 "$SKILL/scripts/atlas.py" build ./city
```

默认 new 生成带原生人物、街道与渡轮的完整虚构校准区。加 --waterfront 时从码头开场。仅当需要旧版最小教学例子时，使用 `new ./corner --compact` 或 `new ./quay --compact --waterfront`，对应 assets/block 与 assets/waterfront。旧版目录原有 build 入口不变。两种运行时的角色、门和水面接口不同。

## 地理工具

- `project` 输入包含 `places` 的 JSON，每项至少含 `id` 和 `geo:[纬度,经度]`。按局部近似输出以原点为中心的候选 `[a,b,0]`，默认是按 ID 索引的字典。加 `--plan` 可直接输出合并了新 `at` 的完整计划，保留已有 z、资料、虚构点和取景偏移。将结果写到新的文件，避免重定向到输入文件。补齐地名、依据、范围等必要字段，检查尺度和重叠后，用草案更新工程的 `plan.json`。span 是目标地面跨度，单位为绘图网格。移动或压缩后用 check 复查。既有项目可临时导出相同 JSON。
- `check` 校验以下数据契约。真实地点要有来源和可观察的特征。只有虚构练习点可设 `fiction:true` 且不提供 geo。缺资料时把未核实的草案单列，避免把它登记成已验证地点。脚本不访问网页，不能确认引用的权威性、真实性和图像内容。
- `build` 包含 check 并验证世界边界。默认两行 `axes` 分别是地面向东和向北的线性分量，即东向为 a−b、北向为 −a−b。旋转或使用其他投影时给出对应矩阵。Z 和镜头偏移不参与地理检查。默认忽略同一轴距离不超过 15 米的近似平局，按资料精度调整 `toleranceM`。输出区分点对数、实际比较轴数及忽略数。
- 可选 `routes` 将参考顺序 expected 与模拟器实际使用或导出的 stops 对比。可选 `joints` 检查相邻段的两端点三维间隙。端点应从实际几何导出，避免手工把期望抄到实测值。脚本不会推断街道是否可走、路线是否穿墙或检查整个渲染画面。
- 两种模板烘焙时使用整区静态缓冲，限制为 1600 万像素。更大地图采用分块方案，或在另一运行时复用 check。取景偏移写入 `aim:[dx,dy]`，相对地面锚点投影，向上为负。调整 bounds 覆盖屋顶和视窗边缘。

以下是用于理解地理字段的虚构平面练习，使用旧版尺寸。真实项目换成有依据的地点，在每个地点添加 `"geo":[lat,lon]`、`"sources":["地图链接","照片链接"]`、`"observed":"实景形体与方向"`，去掉 fiction。

```json
{
  "title": "Quay study", "lang":"en",
  "bounds":[-1200,-800,2400,1600],
  "axes":[[1,-1],[-1,-1]], "toleranceM":15,
  "places":[
    {"id":"dock","name":"Dock","at":[0,0,2],"fiction":true},
    {"id":"gate","name":"Gate","at":[200,0,2],"aim":[0,-92],"fiction":true}
  ],
  "routes":[{"name":"Waterfront","expected":["gate","dock"],"stops":["gate","dock"]}],
  "joints":[{"name":"Ramp to deck","end":[12,2,22],"start":[12,2,22],"tolerance":1}]
}
```

## 旧版 --compact 接口

仅适用于轻量版。默认项目请用[独立建城](studio.md)中的 API。

一次替换 `plan.json` 和 `scene.js` 的示例 ID、建筑、路面和行动，不能仅换标题。用 `places[id].at` 推导建筑、门、路径和音源。保留函数 `paintCity(places)` 和 `animateCity(t,places,actors)`，后者的 t 是秒。先在前者铺设足够大的地表，防止平移见黑边。建议每个地标独立绘制函数，每个区域调用 `Pixel.seed(stableInteger)`。以下是可组合的 API。

| 模块 | 坐标和用途 |
| --- | --- |
| Pixel | `proj(a,b,z)` 返回 `[a-b,(a+b)/2-z,z]`。颜色用 0xRRGGBB，可按位或 bulb、neon、cold 表示灯光。z 从零向上，相同投影位置较高像素胜出。图块边界是屏幕世界坐标，正负均可 |
| Pixel | `box(a,b,z,w,d,h,top,sunny,cool)`，`flat(a,b,w,d,z,color)`，`wall(side,a,b,z,w,h,color)`，`cyl(a,b,z,r,h,color)`，`disk(a,b,z,r,color)`。side 0 沿 +a，1 沿 −b |
| Pixel | `line([a,b,z],[a,b,z],color,width)`，`face([[a,b,z],...],color)` 绘凸面。凹多边形先拆三角形。`plot(x,y,z,color)` 用投影后的屏幕世界坐标。字体仅支持拉丁大写、数字和部分符号。其他文字用本地字形栅格化或手绘，确认缺字情况 |
| Water | `Water.color('lake',0x218495)` 返回带材质的底色，可供 `flat`、`disk` 和 `face` 使用。水波、静态倒影与点击涟漪由模板合成，详见[水面与渡运](water.md) |
| Buildings | `building(a,b,w,d,upperFloors,wallColor,trim,sign,style,sideSign,stripes)`，`office(a,b,w,d,floors,accent,title,style)`。适于宽深约 140–230 的填充建筑。专属地标用 `facade(side,a,b)` 的 panel、slab、point 与自绘屋顶。用 `Buildings.entrances` 查生成的门位，先验证通路 |
| drawTree | `drawTree(a,b,type,variant,height,size)`。类型 0 阔叶、1 窄树、2 花木、3 幼树、4 棕榈。变体 0–2，棕榈另传倾角、树高和比例 |
| actors | `person(a,b,z,id,row,frame)`。40 套可改角色，脚锚 [32,58]。行走 row 0–7 每方向 12 帧，8 和 9 为待机与眨眼，10 为坐姿 0–2，11 为动作 0–3。座位位置由场景提供 |
| actors | `walk([a,b,z],[u,v,h],id,t,speed,lane)` 往返直线含线性坡度，`car(a,b,z,id,reverse)` 沿 a 轴绘车，位置和车流在 scene.js 中控制。新方向需要变换车辆各部件和灯光 |
| actors | `visit(a,b,z,id,t)` 演示 +b 朝向商店的来客和联动开门。新立面要重新对齐门宽、接近区和返回路径。没有内置的路径规划、列车、音频或点击开门 |
| atlas | 页面控制台 `atlas.seek("id",秒,光照)` 暂停并重画，0 日间、1 黄昏、2 夜间。`atlas.state()` 返回时间与镜头。选择器按照 places 顺序生成。模板支持拖拽、滚轮、触屏双指、键盘、暂停和复位。点水后可暂停观察。再次 seek 会清掉临时涟漪 |

向外扩充前，先看每个取景点是否能出现目标。按需添加城市索引、路线、跟随、不同层级、商店互动和音频。保持页面能离线打开。大型地图可拆成网站版和单文件版，各自测试。
