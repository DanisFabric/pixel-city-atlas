# 从空目录到独立成品

新建浏览器作品时使用。包内已有场景生成器、车辆与人物源码、街道设施、动态门、航线、倒影、灯光和触屏控制。无需读任何旧项目。用绝对路径定位本技能，以下均在目标工作区执行。

先按 [NB3 创作与导入](nb3.md) 选择并调用相关技能。new 默认会检查 NB3，缺失时自动安装。用户明确要求离线或禁装时使用 `new ./city --offline`。内置素材始终可用。额外的换装、八向角色、道具和动物循环通过 `nb3_import.py` 存在项目中。

```sh
python3 "$SKILL/scripts/atlas.py" new ./city
# 已有空目录也可用 new . ，不要向有用户文件的目录强行写入
python3 "$SKILL/scripts/atlas.py" check ./city
python3 "$SKILL/scripts/atlas.py" build ./city
python3 "$SKILL/scripts/atlas.py" review ./city
```

先打开校准场景。用 `atlas.seek('exchange',2,0,2.2)` 看人物和车轮，`atlas.seek('landing',4,0,1.8)` 看乘客，`atlas.seek('dock',38,2,1.3)` 看夜景。比较本页两张实测图。**这是衡量细节的样本，港口、塔楼、美国街道与店名都不属于新城市。** 到此为止只完成了环境校准。

![原生街面和民众的细节，注意橱窗、交通灯、步态与地面投影](street-standard.png)
![沿同一落点衔接码头、跳板、舷门、旅客与倒影](pier-standard.png)

## 先完成一个能验收的当地街角

1. 对实景先做[地理校验](place.md)。选一张能同时看清主要地标、门前人流、路缘和交通的参考照片。记录锚点、屏幕可辨的特征和一处容易画错的遮挡。在 `plan.json` 保留 `"engine":"studio"`，替换题名、语言、地点、坐标、检验点与路线，删掉 `study` 和所有不属于当地的内容。每个地点加 `signature`，用一句话说明遮住地名后应看到的具体形状或行为。一般锚点可设为门前，另用 `aim:[dx,dy]` 对准塔冠。地理字段、轴向、路线和衔接见[工具](kit.md)。
2. **让角色按原始尺寸进入最终画面。** 新城主要改 `scene.js` 的两个回调及 `plan.json`，保留 world、engine、controls 和原生实体。画布尺寸由相机决定，桌面 1366×800 在默认缩放下约 2120×1242 逻辑像素。64×64 人物格含透明边界，站立可见高度通常 55–60，脚锚 [32,58]，车长投影约 130，公交约 230。店铺层高约 90，上层约 70，门高约 60。**保持同一个单位。** 不要把人车抽点成 20 多像素再放大，或把整条街缩进同一屏。需要多放几个街区时做分区导航、相机偏移或按区加载。若物体过大，先调街宽、楼距、机位、地理压缩和屏幕显示比例。
3. 先在 `paintCity(sites)` 铺满地形、道路和人行道。按 `sites.get(id).at` 推导每个地标的独立绘制函数，从体块到开间、屋顶和入口。用门前真实宽度给客流让位。保留后街与屋顶层次。检查白天轮廓、黄昏材质、夜间局部光以及近景的一段完整动作，再扩展至其他地点。拒绝重复一栋楼只改贴牌。主街、后巷、树种、招牌文字、交通工具、服饰、营业行为至少应能从当地资料解释。用 `shell.html` 和 `controls.js` 本地化文案和导览，不把示例的按钮语言强加给新项目。
4. 在 `animateCity(t,sites,actors)` 添加有本地原因的事件。一个时钟驱动角色、设施、交通、灯、附加音频和相机。优先复用原生路径与渲染，再扩展动作。不要为了加入当地公交或船舶改写整个运行时。
5. 以相近的**人物屏幕高度**比较校准街角和新街角。观察人物袖口、轮拱、树冠、底商玻璃、台阶、屋檐、接触阴影和街后方的遮挡。新图缩小仍能指认地标，放大又有行为可看才扩区。删除示例分支、临时替代色和无关船队。

### 实际退化案例

![六个姿态的同高比较，分别按缩小采样与原生采样显示](scale-comparison.png)

一次外滩工程的复盘发现，原人物姿态与图集一致。合成时把 64×64 的角色格重采样为 21×23，六个姿态由 58–59 像素高变为 22。汽车也只取了约 39% 的线性采样，前景树冠宽度系数仅 0.24。放大镜头无法找回丢掉的鞋、轮拱、相机带和包扣。图中上下行用同一组姿态、相同显示高度。类似问题先追查从源格、裁切、逐像素绘制、遮挡到显示的每一步，再决定是否重画素材。小树和远处人影可以更小，主街前景要保住细节。

## 接口速查

- `bounds:[left,top,width,height]` 使用投影后的逻辑像素，宽高是 512 的倍数，合计至多 1600 万。烘焙阶段整区生成再按 512 分块，留足屋顶和边缘位置。先用 `[-2560,0,5120,3072]` 或较小区域。投影 `[a-b,(a+b)/2-z]`，用 `Pixel.flat`、`wall`、`face`、`box`、`line`、`cyl`、`disk`、`sprite`。颜色为 RGB 整数，按位或 `Pixel.bulb`、`neon`、`cold` 或 `wave` 标材质。引擎自动生成投影、阴影、生成反射、深度与材料图。每街区单独设 `Pixel.seed`。地块外沿和相机可达区都要画满。小道具名见 `Object.keys(Props)`，不必打开大段编码的 art.js。随项目保留 NB3-LICENSES.txt。
- **规则街网。** `District.block(i,j,(a,b)=>{…})` 负责四周路、铺地、灯、人行线和街树。每格 736，地块原点为 `[736*i,736*j]`，主体宜在相对 140–574 范围，行人通道在 116、602 附近。车流使用非负网格，负格可用作边缘布景。仅作陪衬的建筑可用 `District.row(a,b,['CAFE','BOOKS','TEA'],1)`。每个重要地点都需要专门的体量、立面比例与门前故事。
- **不规则路网。** 不要用矩形网格套弯曲的岸线。直接画岸线多边形、人行台阶和局部地块，独立用 `Street.walk(a,b,u,v,count,z,lane)` 走直线、`Street.bench(a,b,side,occupied,z)` 安排座椅、`Street.tree(a,b,type)` 种树、`Street.glow(a,b,z,radius,kind)` 加局部灯光。自定义车道用 `actors.vehicle(a,b,z,id,axis,reverse,braking,type)`，axis 0 沿 a，1 沿 b，type 为 car、taxi 或 bus。调用者按信号给出位置、刹车和方向。网格车流用 `Street.edge(i,j,axis)` 和 `Street.data.leftTraffic`。公交标识由 plan.busLabel 和 busLine 配置，车辆模型可改 vehicles.js。
- **立面与门。** `Buildings.building(a,b,w,d,n,wallColor,trim,name,style,sideName)` 和 `office` 提供次要建筑。定制楼用 `Buildings.facade(side,a,b)` 的 panel、slab、point，配合 `glass`、`windows`、`awning`、`frontGable` 等。side 0 沿 +a，1 沿 −b。使用 `Buildings.shopfront(side,a,b,width,trim,name)` 会登记门。非网格临街门应将 `Street.data.doors.at(-1).landing=[reach,dir,run]` 设为向街侧的净距离、转向符号 ±1、沿街步行长度，例 [32,1,130]。门前地面按 z=4，其他高度需同步改 doors.js 与门扇绘制。遮挡过重会过滤，查 `CITY.doors` 与 `atlas.inspect().doors`。用 `d.cue` 设置抵达时刻。
- **动作。** `Street.data.wardrobe={5:{role:'camera',coat:0x265594}}` 定制服装。`actors.person(a,b,z,id,row,frame,flip,idle)` 用 0–39 号角色，行 0–7 为 8 个方向各 12 帧，8/9 为待机/眨眼，10 坐姿，11 动作。动作帧 1 拍照，3 看手机，10→11 抬饮料。步行、等候、过街、台阶可用 `actors.routeWalker('unique',5,[[0,900,900,4],[4,1040,900,4],[6,1040,900,4],[10,900,900,4]],t,1)`，节点为 [秒,a,b,z]，位置相同即停下做动作，末点闭合。按当地信号、脚程和建筑遮挡编排，检查脚底与车道。
- **滨水。** `Pixel.flat(a,b,w,d,0,Pixel.wave|0x298bad)` 画海面，池塘可用 z=3，按真实岸线切面。`Street.data.sunX` 是夕阳反光的投影横坐标。示例 `District.pier(a,b,length)` 对应 `Street.data.cruise={stops:[[a,b,length],…]}`，仅演示两个朝 +b 伸出的平行泊位。换岸向、船种或停靠数时重设 cruise.js 的进出切线、舷门及乘客路线并复测完整一圈。无水域删除码头与 cruise 配置。参考[水面与渡运](water.md)。
- **摄像机。** `atlas.seek(id,time,mood,zoom=1)` 暂停并同步重绘，光照 0/1/2。图像解码后才有 `window.atlas`。`atlas.state()` 读实际视野，`atlas.inspect()` 采样合成图。手势、键盘、跟随、点门、点水见 controls.js。无声底板，如需声音按[城市配乐](music.md)另配。

## 专属街角示例

参考[影院与唱片行源码](cinema-example.js)和[对应的计划](cinema-plan.json)。这是一次从空目录构建的虚构场景，适合学习如何用折退体块、竖窗、月牙、挑出的灯箱和侧墙壁画表现一个地方。需要运行时在另一个空目录使用 new，把这两个参考文件分别复制成 scene.js 和 plan.json，再 build。界面可自行本地化。

![同一个引擎在无水域街区的应用](cinema-standard.png)

- 在自绘墙面预留门口，按门中心注册 `Street.data.doors.push({kind:'theatre',a,b,s:0,name:'Hall',landing:[50,1,120],cue:-5.7})`。剧院有红框与爆米花，办公室有门禁。其他店可加 `prop:'bouquet'`、`'coffee'`、`'book'`、`'boba'` 或 `'record'`，让本地文字招牌与动作解耦。商铺注册后可用 `Street.data.doors.at(-1).prop='book'`。
- cue 对准进门，出门通常晚约 5–6 秒，实际按 `visitAt(d,t)` 复核。这条街四扇门用 `-5.75+i*0.68` 错开出门，内侧乘客先向前走更远，再沿街分流。先用近景检查人有没有穿过挑檐、排队时有没有重叠，再定远景机位。
- 地面亮条、灯箱、立面和人形成同一个空间。远景先看建筑的辨识度，靠近检查视线高度、门扇与道具。跟随动作时留出镜头前方的空间。

## 验收

在 plan.checks 选择确实有目标且不会被遮挡的地点和时刻，至少含一处近景。示例 `[{"place":"main","zoom":2.1,"time":3.5,"expect":["person","car","door"]}]`。可选 person、car、bus、door、water、ferry、passenger、motion。安静公园等无机动车项目可设 `traffic:false`，无人场景可设 `population:false`。不要为消除失败而删掉场景本应有的对象。

```sh
python3 "$SKILL/scripts/atlas.py" build ./city
python3 "$SKILL/scripts/atlas.py" review ./city --release
node "$SKILL/scripts/capture.cjs" ./city ./review-01
python3 "$SKILL/scripts/atlas.py" review ./city --release --report ./review-01/report.json
```

后两步仅在 Node、Playwright 和 Chromium 可用时运行。先确认 node 与所安装的 Playwright 版本兼容。遇到 Node 18 无法加载新版 Playwright 时，优先选用与该模块配套的运行时，测试过 Node 24。用现有浏览器可设 CHROME 为可执行文件路径。没有这些工具时用实际浏览器和同一套视角逐项人工检查，不要声称跑过自动检查。以[实测清单](review.md)为准。校准街区保留 study，运行 review 不加 --release。验收脚本不判断实景真伪和美感。
