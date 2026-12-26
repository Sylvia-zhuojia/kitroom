# 兔不乖的组件工作台

[打开在线工作台](https://sylvia-zhuojia.github.io/kitroom/) · [浏览 100 条提示词](Kitroom-prompts.md) · [下载源码](https://sylvia-zhuojia.github.io/kitroom/kitroom.zip)

浏览 11 个开源库的 100 段交互演示视频。点开视频即可试用真实组件、复制 AI 提示词或查看 React、TypeScript 和 CSS 代码。收藏、布局和主题保存在本机浏览器中。项目没有后端或统计脚本。

![兔不乖的组件工作台预览](docs/preview.png)

## 把效果交给编程助手

1. 按关键词、分类或库名找到目标效果，观看卡片中的演示，点击视频或标题进入交互预览。
2. 点击「复制提示词」并粘贴到 Codex 等编程助手。每条提示词包含具体效果、操作反馈、技术选型与验证要求。
3. 需要增加业务条件时点击效果名，在预览下编辑并复制。关闭详情后不保留编辑内容。若浏览器拦截剪贴板操作，可从弹窗手动复制。
4. 「导出提示词」按当前筛选导出 Markdown。收藏后可在「我的收藏」中一次导出所选效果。导出使用原始提示词。

## 视频预览

网格和列表中的每个效果都有独立的 6 秒静音循环视频。画面展示模拟输入、点击或拖动的过程和结果，使用示例数据。点击视频可试用组件，详情中的「重置」能恢复初始状态。

- 只有进入视口的视频会播放，滚出视口、切换到后台或打开详情后暂停。
- 用工具栏的「暂停全部」和「播放全部」统一控制。悬停或用键盘聚焦卡片，可在左上角单独暂停或播放。
- 系统开启减少动态效果时默认暂停。浏览器限制自动播放时可手动播放。无法解码时显示封面，仍可点击试用。

## 快速启动

使用 Node.js 22.12+ 和 npm，在项目根目录运行以下命令。

```sh
npm ci
npm run dev
```

运行 `npm run build` 将执行 TypeScript 检查，更新第三方许可、生成源码包及可部署的 `dist/`。可以在浏览器直接打开构建后的 `dist/Kitroom.html`，或用 `npm run preview` 预览静态站点。离线版已内嵌视频、图片、依赖和源码包。修改源码后再次运行构建以刷新下载内容。

## 在线部署

运行 `npm run build:pages`，将 `site/` 作为静态目录发布。在线版从 esm.sh 和 jsDelivr 加载固定版本的 npm 包与日历样式，需要能连接这两个 CDN。源码包不含第三方实现。自托管离线版请使用 `npm run build` 并保留构建生成的版权和许可声明。

## 按需复用

点击卡片的代码图标，在已有的 React 19 + TypeScript 应用中运行对应安装命令，分别复制 TSX 和 CSS。也可以直接从本项目复制所需文件和共用的 `src/components/kit.css`。单独复制组件时无需导入整个目录。

```tsx
import './components/kit.css'
import { Passcode } from './components/Passcode'

export default function Example() {
  return <Passcode onComplete={() => console.log('输入完成')} />
}
```

| 组件文件 | 依赖 | 试用方式 |
| --- | --- | --- |
| Notice | sonner | 点击示例显示通知，叉号关闭 |
| Palette | cmdk | 搜索命令并按回车，使用 onSelect 接入业务 |
| Passcode | input-otp | 输入六位模拟数字，onComplete 返回完整输入 |
| Counter | @number-flow/react | 点击切换数字与折线图 |
| Carousel | embla-carousel-react | 滑动或使用箭头，images 接收图片地址数组 |
| SortList | @dnd-kit/react（新架构） | 拖动或按空格、方向键、空格 |
| Calendar | react-day-picker | 按月份浏览，单选或取消日期 |
| DropArea | react-dropzone | 单文件本地校验，onFile 返回 File |
| DataTable | @tanstack/react-table | 点击列头排序，Shift 多列排序 |
| Tooltip | @floating-ui/react | 悬停、轻触或聚焦，Esc 关闭 |
| Controls | radix-ui | 滑杆、开关、单选、文本工具栏等 10 个交互 |
| Panels | radix-ui | 手风琴、标签页、折叠、密度和布局等 10 个交互 |

演示不会发送验证码、访问真实项目或上传文件。轮播默认读取 `public/landscapes/`，在其他项目中请传入自己的图片地址或同时复制素材。图标来自 lucide-react。

## 框架与版本

工作台的 TSX 均为 React 示例。Sonner、cmdk、input-otp、react-day-picker 和 react-dropzone 这些 npm 包仅支持 React。Vue 或 Svelte 项目应改用对应包和框架写法。

| 系列 | React | Vue | Svelte |
| --- | --- | --- | --- |
| Embla | embla-carousel-react | embla-carousel-vue | embla-carousel-svelte |
| NumberFlow | @number-flow/react | @number-flow/vue | @number-flow/svelte |
| dnd-kit 新架构 | @dnd-kit/react | @dnd-kit/vue | @dnd-kit/svelte |
| TanStack Table | @tanstack/react-table | @tanstack/vue-table | @tanstack/svelte-table |
| Floating UI | @floating-ui/react | @floating-ui/vue | 可用 @floating-ui/dom 做定位，需自行连接交互 |

开发之前运行 `npm run check:deps`，查询 npm 最新稳定版本并读取已安装声明。查看输出路径对应的接口定义与重导出，再按目标版本写代码。命令遇到版本差异以非零状态退出，不自动升级。当前示例使用 TanStack Table v9 的 useTable、DayPicker v10 和 dnd-kit 新架构的 DragDropProvider。

## 在已有 shadcn/ui 的 React 项目中

先检查 components.json 和已有文件。按需添加尚缺的组件，避免覆盖项目定制。以下命令展示全部对应的 CLI 名称。

```sh
npx shadcn@latest add command sonner calendar carousel input-otp table
```

Command 使用 cmdk，Sonner 使用 sonner，Calendar 使用 react-day-picker，Carousel 使用 embla-carousel-react，Input OTP 使用 input-otp。Data Table 是组合示例，在默认注册表中先添加基础 Table，再安装 `@tanstack/react-table` 并按所用主版本配置列和行模型。工作台「接入」页提供逐项命令。

## 目录与维护

- `public/clips/` 存放演示 MP4（H.264，600 × 360，无音轨）和同名 WebP 封面。基础效果以组件名命名，扩展效果以「组件名-预设标识」命名。修改交互后同步更新这两个文件，构建会检查是否齐全。
- `src/components/` 是独立组件与样式，`index.ts` 提供统一导出。
- `src/effects/` 提供扩展组件，`preset` 参数切换效果。代码面板将当前预设设为默认值。日历扩展示例还用到基础日历样式。
- `src/workbench/effects.ts` 记录预设名、展示名称、操作说明、专属提示词要求。
- `src/workbench/catalog.tsx` 定义分类、依赖和交互提示。代码面板直接读取组件与同名样式段。
- `scripts/prepare.mjs` 汇总生产依赖的许可，打包可公开的源文件。不要在示例目录放置私人数据。
- `AGENTS.md` 记录本仓库的组件复用约定。

## 许可

工作台原创代码采用 [MIT](LICENSE)。[兔不乖角色形象与插画](licenses/character.txt) 不包含在代码许可中。项目以 npm 依赖集成上游库，未合并上游仓库历史。在线版提供[依赖版本与许可清单](https://sylvia-zhuojia.github.io/kitroom/THIRD_PARTY_NOTICES.txt)。轮播用图适用 [Unsplash License](licenses/photos.txt)。分发构建产物时请保留许可文件。
