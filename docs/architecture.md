# Architecture
计划 React + TypeScript + Vite、Tailwind、Zustand、SVG/Motion、Tone.js、localStorage；静态 H5，无后端。Codex 初始化时选择兼容版本并锁定依赖。
src/pages (Home, Player, Completion)、components、engine/{training,music,timeline}、exercises、animations、stores、types。课程说明可在首页弹层实现，非独立导航。
课程配置包含 id/version/status、阶段时长、提示、动画、音乐映射、安全信息。训练引擎不依赖 UI；单调时钟计算有效经过时间，暂停期间不计时，动画与音频共享进度，禁止独立 interval 累加漂移。
状态 Ready→Countdown→Playing→Completed；Countdown/Playing 可进入 Paused/Interrupted；恢复需用户确认并重新准备；可结束为 Aborted。完成写入幂等 sessionId 记录。
visibilitychange/pagehide/音频状态异常时暂停并持久化；锁屏、来电、蓝牙断开仅尽力检测，H5 无可靠全量系统事件。返回不自动播放；刷新恢复暂停快照，网络断开已加载课程可继续。不要因正常静音误判中断。音频失败提供无音乐模式；无语音时提前告知远眺阶段需其他可感知提示。
localStorage 保存版本化 session 快照及完成记录（sessionId/courseId/version/completedAt/activeSeconds），按本地日期计算统计；处理损坏、禁用和容量异常。不得伪造记录。
测试：状态转换、阶段边界、暂停恢复、重复完成、刷新、后台、音频失败、iOS Safari/Android Chrome/桌面真机；部署 GitHub Pages 时验证 base path。