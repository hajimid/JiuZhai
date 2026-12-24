# 飞越九寨沟 · 四季漫游

网页默认从游客检票入口的门前广场起飞，初始为深秋晴天。可以穿过一层候车厅或沿右侧坡道飞上二层，回望双层发车区，再沿山谷飞到树正群海、五花海和长海。十个景点共用一片连续地形。画面、节气、天气和飞行数据均为模拟，不能用于导航。

## 体验

- 单文件版可以用桌面浏览器直接打开。建议开启硬件加速。场景内置地形、纹理、字体、实时地图、六段音乐和两套渲染器，打开外部资料链接需要联网。
- 部署目录是 `dist/`。用静态服务器运行多文件版，避免浏览器对本地跨文件读取的限制。在项目目录执行 `python3 -m http.server 8000 --directory dist`，再打开 [本机预览](http://127.0.0.1:8000/)。
- 自动选择 WebGL 2 或 WebAssembly 轻量渲染。轻量模式飞行时降低分辨率，悬停后恢复较高清晰度，光影、雾效和树枝细节会有差异。“飞行指南 → 画面”里可以修改画质、速度和方向键灵敏度。
- 可从景点菜单选择经典或近景。按 G 启动自动飞行，再按可暂停或继续。手动操作会立即接管。从检票入口按默认速度飞完整条环线约 42 分钟。
- 镜头的最低高度随水面、岸坡、林地和建筑区域变化，可以低飞看道路和隧道入口。场景面向空中观景，未模拟隧道内部的连续通行。

| 按键 | 动作 |
| --- | --- |
| W / S，A / D | 前后、左右平移 |
| ↑ / ↓，← / → | 抬头、低头，向左、向右转 |
| Q / E，Z / X | 下降、上升，向左、向右倾斜 |
| I / O | 按住 I 加速，按住 O 慢速运镜。适用于手动和自动飞行 |
| 空格 | 刹停并退出自动飞行 |
| 0 / B | 回到入口广场、在入口附近轮换十个机位 |
| G | 开始、暂停或继续自动飞行 |
| V / R | 切换远近视角、回到经典视角 |
| - / = | 上一季、下一季，首尾循环 |
| [ / ] | 上一种、下一种天气，首尾循环 |
| M | 小地图与大地图切换，不中断飞行 |
| N | 播放或暂停《航拍中国》，再次播放从暂停处继续 |
| 滚轮 | 在场景内调整飞行速度，在大地图内缩放地图 |
| P / H / F | 保存照片、隐藏界面、全屏 |
| ? | 飞行指南 |
| 鼠标拖动 | 改变观察方向 |
| 触屏 | 左摇杆平移，右侧加减升降，拖动画面改变方向 |

按住方向键有渐进的启动和停止。默认转向上限每秒 20°，俯仰每秒 14°，按住 O 时分别为每秒 5.4° 和 3.78°。方向键灵敏度可单独在 0.3 到 1.6 倍之间调整。画质与方向键灵敏度保存在本机。

## 游客检票入口

在右上角打开“入口机位”，点“穿行一层”或“沿坡上楼”从门前广场出发。按 B 依次切换门前广场、入口闸机、一层候车厅、二层平台、一层乘车口、发车环道、双层车站、集散中心全景、车道汇流口和临溪公路。可在任一机位按 G 接上山谷航线。

地址参数 `?spot=entrance&view=junction` 直接打开车道汇流口，`?spot=entrance&view=river` 可看临溪公路。十个机位的 `view` 参数依次为 `front`、`near`、`hall`、`deck`、`boarding`、`dispatch`、`reverse`、`aerial`、`junction`、`river`。

双层平台、弧形雨棚、候车队列与环道根据照片和航拍参考建模。站内停有 16 辆绿色景区车和 6 辆浅色中巴，车辆为静态模型。临溪公路在模型中与主路等宽，路面全幅 8.8 米。两层环道的四条匝道逐步并入主路，东侧支路单独汇入外环。道路尺寸和车流布置按观景需要调整。

## 实时地图与音乐

小地图跟随飞行位置，上方固定为北。橙色箭头指示镜头方向，实线记录已飞过的路径，虚线显示前方的自动航线。按 M 或点击地图展开，可单指拖动、双指缩放，也可使用鼠标，点“全谷”浏览十个景点，点“跟随”返回当前位置。按 M 或 Esc 收起。切换起飞点时清空轨迹。地图使用与三维模型相同的本地坐标和高程，无需定位权限。

按 N 或右上角音符开始播放。顺序为 Intro → 01 → 02-2 → 02-6 → 02-9 → 结尾钢琴 → Intro。在线站点按需读取正在播放的文件，离线版从内嵌的音频创建本地播放地址。“飞行指南 → 声音”里可选曲、调音乐音量、单独开启合成的风声、水流与鸟鸣。音乐音量设置保存在本机，部分手机由系统控制音量。六段王备《航拍中国》配乐来自项目方提供的 MP3，音乐权利归原权利人所有。

## 景点直达

网址可以添加参数，如 `?spot=changhai&view=near&season=winter&weather=snow`。参数 `view=near` 选择近景，省略时使用经典视角。天气可选 `sun`、`cloud`、`fog`、`rain`、`snow`、`dusk`。季节可选 `spring`、`summer`、`autumn`、`winter`。

| 数字键 | 景点 | spot |
| --- | --- | --- |
| 1 | 五花海 | wuhua |
| 2 | 熊猫海 | panda |
| 3 | 箭竹海 | arrow |
| 4 | 珍珠滩瀑布 | pearl |
| 5 | 镜海 | mirror |
| 6 | 诺日朗瀑布 | nuorilang |
| 7 | 犀牛海 | rhino |
| 8 | 树正群海 | shuzheng |
| 9 | 长海 | changhai |
| 0 | 游客检票入口 | entrance |

## 开发与检查

预构建的 `dist` 目录可直接发布。修改代码时建议使用 Node.js 22 或 24。在项目根目录依次运行以下命令。

```sh
npm ci
npm run build
npm run check
npm run standalone
```

构建脚本会从 `dist/wordmark.svg` 的轮廓生成入口字模，并分别打包主线程和渲染线程。检查脚本会验证资源、地形、20 个景点起飞位置、入口的 11 条自动航线和 3 条手动穿行路线、键盘转速及曲目顺序。它还检查匝道接缝、路宽、纵横坡、10 个谷内路口和步道净距。最后一条命令生成 `standalone/飞越九寨沟.html`，也可用 `npm run standalone -- 路径.html` 指定输出文件。

- `src/pilot.js` 负责起飞点、视角与自动航线，坐标依次为东向、海拔、南向，单位是米。
- `src/chart.js` 与 `src/atlas.js` 负责地图、航向、路径和等高线。底图 `dist/assets/relief.webp` 已预先渲染。更换高程后可另装 sharp 并运行 `node tools/relief.mjs` 重建底图。
- `src/music.js` 管理曲序、音量与播放状态，音频位于 `dist/music/`。
- `src/data.js` 和 `src/mesh.js` 读取高程、湖床和河道数据，并按飞行距离调整网格。源码包附带预处理后的地形、树冠、枝序、材质和字体资源。无需重新下载原始数据。
- `src/forest.js`、`src/boughs.js` 和 `src/details.js` 处理乔木、枝叶、近岸枯木、石块和栈道。
- `src/water.js`、`src/shelves.js`、`src/cascades.js`、`src/spray.js` 与 `src/landmarks.js` 处理湖面反射、浅滩、水帘、飞沫和景区设施。
- `src/station.js` 统一入口局部坐标、坡道、车道和溪流。`src/stationFlight.js` 定义机位、起飞路线及镜头净空。
- `src/gate.js`、`src/terminal.js`、`src/pavilion.js`、`src/garden.js`、`src/fittings.js` 和 `src/visitors.js` 生成建筑、广场和游客。`src/dispatch.js` 与 `src/coaches.js` 生成双层发车区和车辆。
- `src/roads.js`、`src/highway.js` 和 `src/forks.js` 处理公路和谷内岔路。`src/interchange.js`、`src/roadPaint.js` 生成入口匝道、导流岛与标线。
- 入口标牌和光照贴图已随项目打包。若修改相应模型，可另装 sharp，运行 `node tools/boards.mjs` 和 `node tools/shadows.mjs` 重建。生成中文标牌需要本机有中文字体。
- `src/raster.cpp` 是轻量渲染器。已附带 `dist/assets/valley.wasm`。只有改动 C++ 时才需要先运行 `sh tools/wasm.sh`，需要可编译 WebAssembly 的 Clang 和 wasm-ld，构建时使用 LLVM 20。
- `dist/index.html`、`dist/style.css` 和 `dist/sources.html` 为可直接编辑的静态文件。覆盖发布前请核对 `og:image` 指向自己的站点域名。

## 资料与范围

山体参考 [Copernicus GLO-30](https://registry.opendata.aws/copernicus-dem/)，湖岸、公路和部分步道参考 [OpenStreetMap](https://www.openstreetmap.org/copyright)。水岸细节、林相、瀑布、路面及游客设施均有艺术化重建。入口字标由提供的照片描摹并校准轮廓。原图存在虚焦，笔画细节为近似还原。

项目附带处理后的地理数据 `dist/assets/valley.json`，相关矢量数据按 ODbL 1.0 提供。高程署名、纹理清单、资料链接、字体和 Three.js 的许可见 [场景与素材来源](dist/sources.html)。
