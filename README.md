# DeskFit.

让运动像听一首歌一样自然。

Science · Classics · Delight

面向久坐办公人群的响应式 H5 微运动工具。V1 仅开放60秒眼部休息，其他课程预告。无账号、后端、设置或底部导航。

M4 试用版已接入三阶段 SVG 插画、系统语音、提示音和完成反馈。点击“开始训练”查看说明，再点击“开始准备”试用 3 秒准备和 60 秒训练。点击曲名可开关配乐，刷新后需主动继续。课程仍待专业审核。开发前阅读 [AGENTS.md](AGENTS.md) 和 [项目路线图](docs/ROADMAP.md) 等项目文档。

配乐《Canon in D Major》由 Kevin MacLeod（incompetech.com）提供，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，已节选、淡入淡出并转码。详见[音源及修改记录](docs/music-system.md)。

## 测试与迭代

[GitHub Pages 测试版](https://vickysir.github.io/deskfit/) · [开发计划](docs/ROADMAP.md) · [进度日志与真机验收](docs/progress.md)

日常开发使用 main，正式版本使用 release。手动推送测试标签或正式标签分别发布到 GitHub Pages 和 Vercel。首次启用步骤见[发布与回退流程](docs/release.md)。

## 本地开发

推荐 Node.js 24 和 npm 11。工程使用 React 19、TypeScript 5.9 严格模式、Vite 7 和 Tailwind CSS 4。首次运行时在仓库根目录执行

```sh
npm ci
npm run dev
```

打开终端输出的本地地址。依赖版本由 package-lock.json 锁定。

| 命令 | 用途 |
| --- | --- |
| `npm run check` | 依次运行 Lint、格式检查、测试、类型检查和生产构建 |
| `npm run typecheck` | 检查应用和构建配置的类型 |
| `npm run lint` | 检查代码和 React Hooks 规则 |
| `npm test` | 运行 Vitest 测试 |
| `npm run test:watch` | 监听变更并重新测试 |
| `npm run format:check` | 检查工程代码格式 |
| `npm run format` | 格式化工程代码 |
| `npm run build` | 类型检查并构建至 dist/ |
| `npm run preview` | 本地预览已生成的生产构建 |

构建使用相对资源路径，便于部署在 GitHub Pages 项目子目录。后续模块按[架构设计](docs/architecture.md)和[音乐系统](docs/music-system.md)分阶段引入。
