# 在 Atlas 中使用 NB3 Pixel Craft

Atlas 负责实景依据、城市坐标、透视、相机、模拟和打包。NB3 提供可定制的角色、动作、道具、动物和场景工具。保留默认的 27 件小道具、锦鲤、原生行人和车辆。用 NB3 补足这座城市特有的内容，例如穿工作服的花店店员、给植物浇水的动作、摊位上的地方特产。先确定动作与建筑的关系，再准备图像。

## 1. 先找到技能和工具

`SKILL` 始终指 Pixel City Atlas 所在目录的绝对路径。给 NB3 分配独立变量，避免照抄其文档时覆盖 Atlas 路径。

```sh
U="$SKILL/scripts/nb3.py"
python3 "$U" ensure
python3 "$U" status
SCENE="$(python3 "$U" where scene)"
DOLL="$(python3 "$U" where paperdoll)"
PROP="$(python3 "$U" where prop)"
CHAR="$(python3 "$U" where character)"
```

- `status` 和 `where` 只读。缺失时 status 输出 missing 并返回非零。默认 `atlas.py new` 已自动执行 ensure，已有项目创作前主动运行 `ensure`。可用 `ensure prop paperdoll` 只检查所需技能。先复用 NB3 环境变量指向的完整仓库、Codex 用户技能目录、Atlas 相邻目录或用户的 .agents/skills 下的完整包或分装子技能。验证 SKILL.md 名称及关键文件。
- 确有缺失时由脚本调用 Codex 的 skill-installer，从 [NB3 官方仓库的已验证版本](https://github.com/cayden970207/nb3-pixel-craft/tree/532beffb69c577d1834813aa3d137dec07f5605c) 安装整包，默认目标为 `$CODEX_HOME/skills` 或 `~/.codex/skills`。无系统安装器时使用 Git 拉取同一提交。先在临时目录检验，再落盘。保留已有副本和定制文件，遇到残缺目录时使用独立目录。别名不可用时直接读嵌套路径。安装完成再用 where 解析，当前任务即可读文件和运行工具，下一轮可按技能名发现。调试可用 `python3 "$U" --skills-dir /path/to/isolated/skills status`。
- 遵循宿主权限。沙箱限制联网或目标目录写入时，用宿主授权机制执行上述安装步骤。若用户要求离线、禁装或安装确实不可用，说明限制并用 `atlas.py new ./city --offline` 继续内置路径。不得静默声称已使用缺失的工具。查询、检验、重建、播放不需要安装。
- **先打开本次所选技能目录内的 SKILL.md，按其任务分支再读相应参考。** 执行其工具或将实际素材、模型和场景方法应用于作品。读文件、跑 --help 或仅拷贝入门示例不能算完成创作。把本次素材用途、来源、许可与可重建命令放在项目里。若本机版本与示例不同，以实际技能说明、输出和命令帮助为准。

## 2. 按创作任务选择，可组合

| 需求 | 主动调用 | 接入与复查 |
|---|---|---|
| 新城区、街口、室内、桥岸、光照 | `nb3-pixel-scene-craft`。先读其场景与尺度指南，查 `kit/library/library.json`。按需用 new_project、check_scene 建独立的场景工作区 | 优先可行走的分层场景。Atlas 原生城市继续使用原有地形、深度、交互和时钟。不要用静态底图替换它们。自动导入器支持库里的单件素材，整套 Blender 场景须单独适配 |
| 服饰、帽子、职业人群、坐姿、端杯、招手 | `nb3-pixel-paperdoll-craft` 的 paper_doll dress、act、fit，按需查 actions.md 与 figures-and-objects.md | 同一身体共享图层。走路脚锚 58，坐下臀锚 45。按杯柄对齐手指，检查前景桌沿与靠背遮挡 |
| 单个角色、八向宠物、四足体型或专属动作 | `nb3-pixel-character-craft` 的 build_quad_mannequins、extract_nb3_strip、assemble_sheet，读 living-motion-guide.md | 人物用 iso8 / studio_64，四足用 quad_iso8 / quad_pet_64。骨架只作创作参考。自定义四足骨架显式传 --preset 和 --out-dir。完成图按方向、落脚和步长检查，禁止拿灰模代替最终角色 |
| 特色商品、街具、花木、小动物、循环动画 | `nb3-pixel-prop-craft` 的 prop_tool、starter_animal、check_sprite。新版还可按实际版本用 pet_walk 等 | 静态对象取落地锚点，循环取共享锚点、时序与首尾帧。近景 1× 和 3× 检查轮廓、脚底与抖动 |

本地工具用 `"$PY" "$U" run 工具名 参数…`，也可按子技能指南直接运行对应入口。选择具备所需依赖的解释器，例如 Python 3.12 与 Pillow、NumPy、SciPy。先检查现有运行环境。只有相关分支需要 Blender 或其他依赖。若现有解释器缺少所选分支需要的包，按宿主授权在项目的独立虚拟环境补齐，并将 PY 指向它。不要改全局 Python。在项目工作目录写中间文件，用 `-B` 或 `PYTHONDONTWRITEBYTECODE=1`，不改已安装的 NB3。不要访问示例游戏截图作为素材。自动安装只覆盖本地 NB3 技能包。不会自动购买服务、上传素材、读取密钥或调用付费生图。若确需付费或外发，按子技能要求先说明用途、数量和费用，取得授权后依试样流程继续。

## 3. 生成、检查、导入

以下例子从 Studio 项目的上级目录执行。按城市需求选用，换成当地服饰、物件和行为。使用项目自己的工作目录和新文件名。下列操作都走本地工具。

```sh
PY=python3
"$PY" -B -c "import PIL, numpy, scipy"
OUT="$PWD/art-source"
mkdir -p "$OUT"
W="$DOLL/samples/wardrobe"
"$PY" "$U" run paper_doll dress "$OUT" vendor "$W/face_calm.png" "$W/shoes_leather.png" "$W/bottom_trousers.png" "$W/top_sweater.png" "$W/hair_short.png"
"$PY" "$U" run paper_doll act "$OUT" hello "stand:1 wave:.5 stand:.3 wave:.5 stand:1.1" "$W/face_calm.png" "$W/shoes_leather.png" "$W/bottom_skirt.png" "$W/top_tee.png" "$W/hair_bob.png"
"$PY" "$U" run starter_animal cells "$PROP/samples/duck_sheet.png" "$OUT" duck --row 0 --width 200 --stand --fps 6
"$PY" "$U" run check_sprite --loop "$OUT/duck_0.png" "$OUT/duck_1.png" "$OUT/duck_2.png" "$OUT/duck_3.png" --foot
IMPORT="$SKILL/scripts/nb3_import.py"
"$PY" "$IMPORT" ./city doll vendor "$OUT/vendor.png"
"$PY" "$IMPORT" ./city loop hello "$OUT/hello.json"
"$PY" "$IMPORT" ./city loop duck "$OUT/duck.json"
"$PY" "$IMPORT" ./city prop blossom "$SCENE/kit/library/tree_pink.png"
```

- 导入只需要 Pillow。目标目录须是已生成的 Studio 项目。每次将原生尺寸、锚点、调色板、帧序与节奏保存为 `nb3-assets/名称.json`，可以带 `--credit "来源和许可"`。同名导入会停止，确认更新同一素材时用 `--replace`。保留授权声明与原始文件。用户自有素材按实际来源填写。
- prop 读取同名 JSON、props.json 或 library.json，支持 anchor 和 ax、ay 两种格式。无锚点时传 `--anchor X Y`。文件名含 tree、bush、sapling 词段会启用植物阴影及颜色处理。其他树木与灌木可加 `--plant`。场景库的预制树可能触发专为少色手绘道具设定的色数或散点提示。要在 1× 和 3× 下确认树冠、枝叶、透明边缘和树下阴影，避免为消除提示直接减色。loop 输入动作 JSON，保留同目录同前缀的编号 PNG，支持 order 与 ms 或 fps。doll 输入 dress 生成的 512×448 图，取五个方向，按身体规则抬身和镜像，坐姿与独立动作走 act。walk 导入已完成的 512×512 八向 8 帧人形图，pet 同规格并按爪底传 `--anchor X Y`。方向依次为 S、SE、E、NE、N、NW、W、SW。其他尺寸走项目原有绘制接口，勿压缩成小图再放大。
- 只有导入过素材，构建器才注入 NB3 接口。原生引擎的 12 帧步态由自己的角色使用，NB3 使用独立的 8 帧表。旧版 compact 与已有非 Studio 引擎直接接入其素材管线。不要把这些接口硬塞进不同宿主。

在 scene.js 对应回调中实际放置。用当前城市锚点替换示例坐标，检查画面和人行净距。

```js
// paintCity(sites) 里，在地面之上种树
NB3.prop("blossom",1540,2376,11)
// animateCity(t,sites,actors) 里，沿路走动、挥手、动物循环
NB3.route("vendor","vendor-01",[[0,1572,2314,11],[11,1957,2314,11],
  [12,1957,2314,11],[23,1572,2314,11],[24,1572,2314,11]],t)
NB3.loop("hello",1783,2374,11,t)
NB3.loop("duck",1640+35*Math.sin(t),2348,11,t,Math.cos(t)<0)
```

需要自主调度时用 `NB3.walk(id,a,b,z,方向索引,步帧)`。route 的第二个参数是唯一跟随键，实际跟随状态为 `nb3:跟随键`，节点为 [秒,a,b,z]。loop 的 z 对站立人物取地面高，坐姿取座面高。loop 的可选末参数是左右镜像。时间统一传模拟秒，勿使用第二个计时器。

## 4. 验收

运行 `python3 "$SKILL/scripts/atlas.py" build ./city`，按[独立建城](studio.md)复测。检查 `NB3.ids()` 和 `NB3.unused()`。截图报告的 nb3.unused 列出本次没有调用过的素材，可能需补测另一时段。调用过的素材也可能在镜头外，仍要在画面里确认新增对象确实出现。复测暂停、跳时、转身、跟随、门前遮挡、日夜换色，比较 3× 放大和最终合成。静态道具须接地，人物保持原生尺度，动作节奏符合当地生活。成品与已导入项目的后续 build 无需 NB3、Pillow、网络或外部素材路径。
