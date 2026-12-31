# Pixel City Atlas · 像素城市图集

[English](README.md) · [技能入口](SKILL.md) · [从零搭建街区](references/studio.md)

用 Codex 把熟悉的地方做成**可以漫游的等距像素城市**。跟着行人走进街边商店，在路口等一轮红绿灯，或者搭上傍晚的渡轮，看两岸的灯一盏盏亮起来。

![黄昏的月神电影院，门前有散场的人群，远处是斑马线和车流](references/cinema-standard.png)

*月神电影院是一个虚构示例。仓库附有它的[街区规划](references/cinema-plan.json)和[场景源码](references/cinema-example.js)。*

## 安装到 Codex

在已安装 Git 的 macOS 或 Linux 终端中运行以下命令。已有同名技能时，请先保留本地修改。

```sh
SKILL="${CODEX_HOME:-$HOME/.codex}/skills/pixel-city-atlas"
git clone https://github.com/DanisFabric/pixel-city-atlas.git "$SKILL"
```

重启 Codex，打开一个空项目，试试这段提示词。

> 用 $pixel-city-atlas 还原从涩谷站八公口走到十字路口的这段路。先核对车站导览图和近期实景照片。让行人等灯、过街，也让约好见面的朋友在八公像前碰头。可以切换白天和霓虹夜景，交付能在本地打开的网页。

这套方法来自像素硅谷、曼哈顿和涩谷的制作经验。仓库包含绘制代码、浏览器引擎、示例场景和实测对照图。原来的三城网站是独立项目。

## 离线试玩码头

在同一个终端中运行以下命令，选一个新的目录生成示例。离线试玩只需要 Python 3 和标准库。

```sh
python3 "$SKILL/scripts/atlas.py" new ./my-pier --waterfront --offline
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

用浏览器直接打开 `my-pier/index.html`。拖动画面，拉近看乘客如何走过跳板，再切换到夜晚观察水面倒影。这个虚构港口叫 Tidewick，适合用来对照人物比例、动作和光影。

![Tidewick 码头，跳板将渡轮甲板和岸边的步行路线连接起来](references/pier-standard.png)

## 换成自己的城市

- **先走通一条路。** 对照[地图与实景照片](references/place.md)，在 `plan.json` 里标出入口、路缘和地标。[地理检查](references/kit.md)能发现方位颠倒，屋顶轮廓等细节需要回到照片核实。
- **画出能认出来的街角。** 在 `scene.js` 中实现[地标特征](references/landmarks.md)、街头活动和灯光。可以参考[涩谷路口的两个信号阶段](references/shibuya.md)，或者跟着[一名乘客登船](references/water.md)。
- **检查最终画面。** 修改后先重新构建，再做检查。完成自己的街区后，按[发布检查与截图流程](references/studio.md)验收。发布检查会拦下未经修改的示范街区。

```sh
python3 "$SKILL/scripts/atlas.py" build ./my-pier
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

## NB3 Pixel Craft

感谢 [cayden970207 和 NB3 Pixel Craft 的贡献者](https://github.com/cayden970207/nb3-pixel-craft)提供角色、换装、道具和场景工具。仓库保留了 [NB3 的许可声明](assets/studio/NB3-LICENSES.txt)。

默认执行 `atlas.py new` 时会查找这四个 NB3 子技能。缺失时会尝试从[上游固定版本](https://github.com/cayden970207/nb3-pixel-craft/tree/532beffb69c577d1834813aa3d137dec07f5605c)安装到 Codex 技能目录。用 `--offline` 可以跳过安装，继续使用内置素材。只想查看安装情况，可运行 `python3 "$SKILL/scripts/nb3.py" status`。[定制和导入素材](references/nb3.md)时可能还需要 Pillow 等工具。
