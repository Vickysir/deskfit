# DeskFit.

让运动像听一首歌一样自然。

Science · Classics · Delight

[打开 DeskFit](https://deskfit-jet.vercel.app/) · [开发计划](docs/ROADMAP.md) · [进度与验收记录](docs/progress.md)

DeskFit 是为久坐办公人群设计的微运动网页应用。当前开放 EP01「眼部休息」，其他课程暂为预告。无需注册，训练记录只保存在当前浏览器中。

## 开始训练

1. 关闭手机静音模式，打开媒体音量。点击「开始训练」查看动作说明。
2. 点击「开始准备」，跟随 3 秒倒计时进入 60 秒训练。语音、提示音和动画会依次引导你自然眨眼、远眺和轻闭双眼。
3. 训练中可点击曲名开关配乐。刷新页面后需手动继续。完成后可查看今日训练次数和时长。

支持添加到主屏幕。首次联网打开并完成缓存后，可离线训练。测试环境和正式环境的训练记录互相独立。

配乐《Canon in D Major》由 Kevin MacLeod（incompetech.com）提供，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，已节选、淡入淡出并转码。详见[音源及修改记录](docs/music-system.md)。

## 版本与发布

| 环境 | 分支 | 当前部署标签 |
| --- | --- | --- |
| [正式环境 · Vercel](https://deskfit-jet.vercel.app/) | `release` | [prod-v1.0.1](https://github.com/Vickysir/deskfit/actions/runs/50432247899) |
| [测试环境 · GitHub Pages](https://vickysir.github.io/deskfit/) | `main` | [test-v1.0.1-rc.1](https://github.com/Vickysir/deskfit/actions/runs/50431932599) |

日常开发在 `main` 进行。测试通过后，将 `release` 快进到已验收的提交。只有手动推送新的环境标签才会触发部署，普通分支推送不会发布。详见[发布与回退流程](docs/release.md)。

正式环境已在 Chrome 验证离线训练和计次保存。手机音频及已安装的 PWA 仍待真机复测。课程科学性与安全性专业审核、音乐版权及署名终审尚未完成，详见 [EP01 审核记录](docs/courses/EP01-review.md)。

## 本地开发

开发前请阅读 [AGENTS.md](AGENTS.md) 和[项目路线图](docs/ROADMAP.md)。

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
