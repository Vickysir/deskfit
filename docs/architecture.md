# Architecture
## M1 工程基础

静态 H5，使用 React、TypeScript strict、Vite 和 Tailwind CSS 的 Vite 插件。npm 管理依赖，提交 package-lock.json。ESLint、Prettier 和 Vitest 分别负责代码检查、格式化与测试。Vite 使用 `base: './'`，资源通过模块导入。暂缓引入 React Router。

入口为 src/main.tsx，App 使用 src/components/PageContainer.tsx。src/styles/tokens.css 维护颜色、字号、间距、圆角和容器宽度，globals.css 处理全局样式、安全区、焦点和减少动态效果偏好。移动端优先，桌面容器最大宽度暂定 48rem。

## M2 首页统计

src/stores/stats.ts 使用 Zustand 共享统计。后续训练引擎仅在 Completed 时调用 recordCompletion，写入失败返回 false。每条完成记录单独使用 localStorage 键 `deskfit:completion:v1:<sessionId>`，重复写入保留首次有效记录。当前接受 courseId 为 EP01、version 为数字 1、activeSeconds 为 60 的记录，completedAt 使用 Date.toISOString() 格式。扩展课程时需保留历史版本的校验规则。

按完成时刻对应的设备本地日期汇总，跨日、页面恢复和其他标签页修改记录时刷新。空记录显示零，损坏条目单独跳过，存储不可读时显示破折号。首页不写入训练记录。

## M3 训练引擎

src/engine/training.ts 根据 performance.now() 的采样值计算准备和有效训练时间。src/stores/training.ts 每约 100ms 请求一次引擎更新并发布快照，阶段切换触发声音提示。暂停、页面隐藏、pagehide 或音频上下文中断时停止调度。恢复时重新准备 3 秒，保留原有效时间。

src/storage/session.ts 按课程及版本保存最近一次训练的 sessionId 与有效毫秒数 elapsed。每个有效秒及暂停时写入，刷新只恢复到中断状态。异常退出可能损失最近一次保存后的进度。同一浏览器的多个标签页共用一个恢复槽位，暂不支持并行跟练。

## M4 训练表现

src/animations/EyeScene.tsx 按阶段配置与有效毫秒数绘制 SVG。通过 motion/react 读取减少动态效果偏好，远眺使用静态窗口。src/engine/music.ts 在准备阶段加载并解码本地配乐，播放时按有效秒数定位，偏差超过 150 毫秒重新对齐。音量和开关只控制配乐节点，语音与提示音独立。

## 模块职责

生产构建通过 vite.config.ts 为 sw.js 注入本次资源列表和内容摘要。Service Worker 按站点路径及版本隔离缓存，只处理应用入口和清单内资源。新版等待旧页面全部关闭后激活，再清理本路径旧缓存。训练记录和快照仍由 localStorage 管理。

- src/pages 按需增加首页、播放器、完成页。课程说明可在首页弹层实现。
- src/exercises 保存课程配置。src/engine/training 是训练时间与状态的唯一事实来源，src/engine/timeline 仅负责引擎内部时间计算。
- src/stores 使用 Zustand 共享业务状态及引擎快照。所有训练状态转换由引擎执行。
- src/animations 以 SVG 为主要载体，通过 motion/react 表现引擎进度。src/engine/audio 根据同一进度调度原生 HTML Audio 或 Web Audio API，后续节奏型课程再评估 Tone.js。
- src/storage 封装原生 localStorage 的读写与异常处理。跨模块共享类型按需放入 src/types。

## 训练与持久化约束

课程配置包含 id/version/status、阶段时长、提示、动画、音乐映射、安全信息。训练引擎不依赖 UI；单调时钟计算有效经过时间，暂停期间不计时，动画与音频共享进度，禁止独立 interval 累加漂移。
状态 Ready→Countdown→Playing→Completed；Countdown/Playing 可进入 Paused/Interrupted；恢复需用户确认并重新准备；可结束为 Aborted。完成写入幂等 sessionId 记录。
visibilitychange/pagehide/音频状态异常时暂停并持久化；锁屏、来电、蓝牙断开仅尽力检测，H5 无可靠全量系统事件。返回不自动播放；刷新恢复暂停快照，网络断开已加载课程可继续。不要因正常静音误判中断。音频失败提供无音乐模式；无语音时提前告知远眺阶段需其他可感知提示。
localStorage 保存版本化 session 快照及完成记录（sessionId/courseId/version/completedAt/activeSeconds），按本地日期计算统计；处理损坏、禁用和容量异常。不得伪造记录。
测试：状态转换、阶段边界、暂停恢复、重复完成、刷新、后台、音频失败、iOS Safari/Android Chrome/桌面真机；部署 GitHub Pages 时验证 base path。

## EP02 多课程适配

课程配置集中在 src/exercises，Training 接收课程并按有效毫秒数选择阶段。EP01 保留 100ms 采样，EP02 每 20ms 请求一次更新，实际进度仍按单调时钟计算。src/engine/choreography.ts 读取验收编排，依左右脚各自起点计算姿态，SVG 不启动单独的训练时钟。恢复时按课程重新准备，保留原有效时间。快照按课程和版本隔离，保留 EP01 旧键。统计按完成记录的有效秒数求和，展示分钟时最多保留一位小数。仍不支持多标签并行训练。

## EP03 动作与收尾

同一 Training 实例按课程播放时长控制完成。EP03 的有效动作到第 64 秒为止，随后恢复自然坐姿，到 67.368 秒才写一次完成记录，统计只累加 64 秒。旧课程默认按全部播放时长计入。恢复快照保留收尾进度。主视图与辅助视图都从引擎阶段和 elapsed 计算姿态，不读取音乐播放位置来切换阶段。
