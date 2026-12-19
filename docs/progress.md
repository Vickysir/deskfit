# DeskFit 迭代日志

按日期追加记录，保留历史结果。每次注明测试版本、设备与浏览器、复现步骤、预期与实际表现、修复提交和复测结果。M0–M4 的阶段范围及验收结果见 [路线图](ROADMAP.md)。

## 2026-12-18 · EP01 首个手机测试版本

- 交付首页、60 秒眼部休息、三阶段插画、语音与配乐、主动恢复和完成统计。M4 后增加准备语音及逐秒提示音，精简动作说明弹窗。专业审核仍待完成。
- [测试地址](https://vickysir.github.io/deskfit/) · [构建 38b188e](https://github.com/Vickysir/deskfit/commit/38b188e71b5834fbc8cc7f79cfba7ea452bcba8e) · [部署记录](https://github.com/Vickysir/deskfit/actions/runs/50302221002)
- 本地 Chrome 已验证中断恢复、重复计次保护、音乐开关和配乐加载失败。短屏曾需滚动才能结束，已压缩插画和间距，在 320×568 视口复测通过。
- 线上复测通过。GitHub Pages 部署成功，入口、CSS、JS 和 AAC 请求均为 HTTP 200。Chrome 模拟 390×844 触控视口，暂停刷新后主动继续，完成三阶段并返回首页，刷新后显示 1 次、今日 1 分钟、累计 1 分钟。类型检查、Lint、格式检查、12 项测试与生产构建通过。

### 首轮真机反馈

用户在手机上体验 EP01，反馈功能正常。手机开启静音模式时听不到声音，关闭静音模式后声音恢复。设备型号、系统和浏览器未记录。后续分别核对倒计时、语音和配乐在两种模式下的表现。

### 真机验收清单

| 检查步骤与预期结果 | iPhone Safari | Android Chrome |
| --- | --- | --- |
| 首次打开，检查安全区、说明弹窗和暂停、结束按钮可见性 | 待测 | 待测 |
| 开始准备，听清准备语音及三次短音，正式训练计时 60 秒 | 待测 | 待测 |
| 在第 15、45、60 秒离屏听提示，检查语音清晰度、配乐音量及静音后的引导 | 待测 | 待测 |
| 切后台、锁屏、来电，记录设备实际中断行为，返回后应主动继续 | 待测 | 待测 |
| 暂停并刷新，确认进度、阶段与重新准备，结束后不计次 | 待测 | 待测 |
| 完整训练一次，返回首页再刷新，次数和时长仅增加一次 | 待测 | 待测 |
| 添加到主屏幕，联网首次启动并等待缓存完成，再断网重开，检查提示音、配乐、进度恢复和统计 | 待测 | 待测 |

### 测试站第二版 · 静音提示和 PWA

动作说明增加关闭手机静音模式和调节媒体音量的提示。使用原品牌文字图标和独立窗口模式。生产构建通过相对路径支持根目录及 /deskfit/。首次联网访问并缓存成功后可离线启动，系统中文语音的离线可用性取决于设备。缓存被清理后需再次联网。

本地 Chrome 安装条件检查通过，模拟 /deskfit/ 断网访问、配乐缓存命中和暂停刷新恢复通过。已复核 390px 和 1440px 弹窗。类型检查、Lint、格式检查、12 项测试及生产构建通过。

[构建 92e2075](https://github.com/Vickysir/deskfit/commit/92e207578e45045bfae5141b6a8064d67691e23f) 已[部署成功](https://github.com/Vickysir/deskfit/actions/runs/50306825508)。线上 Chrome 首次检查等待缓存激活超过 12 秒，复测等待激活后，安装条件检查通过。断网可打开首页、查看静音提示、从缓存加载配乐并在暂停刷新后恢复。真机安装仍待验证。

### V1 上线准备

已建立[发布与回退流程](release.md)，本地执行 `npm run check` 通过，包含 12 项测试和生产构建。Chrome 在本地根路径完成 Service Worker 激活、断网刷新和训练启动。Vercel 账号关联与正式域名仍待验证。

用户反馈 PWA 体验正常，设备和浏览器未记录。已归档 [EP01 科学、安全与音乐核验资料](courses/EP01-review.md)，包括 AOA 指南、课程参数对照、录音许可、文件校验值和播放器署名。专业审核与正式分发复核待填写。

- 发布测试构建后，在浏览器及主屏幕入口分别复核上述清单。验证旧版全部关闭后再启动可加载新版，训练中无强制刷新。
- EP01 记录科学与安全审核人、依据、结论。复核音源署名、许可链接和修改说明。
- 确认 Vercel Hobby 使用条件、域名和回退版本后再发布。其余体验优化暂缓。

### 下一次迭代

优先处理离屏引导遗漏、后台误计时、统计错误，再根据试听调整语音与配乐，最后复核动画和小屏排版。仅记录必要的设备和测试信息。

### 发布流程调整

采用 [双分支、双环境标签发布](release.md)。main 的测试标签发布到 GitHub Pages，release 的正式标签发布到 Vercel。已创建 release 分支、启用远程工作流并将 Pages 来源切换到 GitHub Actions，保留旧 gh-pages 部署历史。production 环境仅允许 prod-v* 标签。

首个测试候选 test-v1.0.0-rc.1 将浏览器标签页图标与 PWA 的 DESKFIT. 文字图标统一。[首次标签发布](https://github.com/Vickysir/deskfit/actions/runs/50321612455)通过，正式任务已跳过，线上离线图标与原图一致。

### Vercel 正式环境准备

已创建并关联 vickysirs-projects/deskfit（Hobby），使用 Node.js 24、Vite、npm ci、npm run check 和 dist，未连接 Git 自动发布。已核对 GitHub production 环境中的 VERCEL_ORG_ID、VERCEL_PROJECT_ID、VERCEL_TOKEN，名称与发布工作流一致。令牌实际部署权限尚未验证。首次正式发布仍待验收。

### 2026-12-19 生产部署尝试（UTC）

经项目负责人确认推送生产标签。[prod-v1.0.0](https://github.com/Vickysir/deskfit/actions/runs/50431672186)（ff981e6）通过 GitHub 检查，Vercel 构建阶段的 Prettier 检查因平台生成文件及 vercel.json 报错。8a9ca31 仅调整 vercel.json，GitHub 保留完整 npm run check，Vercel 执行 npm run build（类型检查与 Vite 构建）。

[test-v1.0.1-rc.1](https://github.com/Vickysir/deskfit/actions/runs/50431932599)（8a9ca31）通过。Chrome 手机视口访问 Pages 返回 200，标签图标与 PWA icon-192.png 一致，断网刷新后可进入自然眨眼。未做本轮真机复测。

[prod-v1.0.1](https://github.com/Vickysir/deskfit/actions/runs/50432247899)（8a9ca31）验证通过，Vercel 以 TEAM_ACCESS_REQUIRED 拦截部署，重试仍被拦截（dpl_9ow2VzeBG4xFAHTPoVVXr1wrCaFP）。需核对团队所有者的 GitHub 登录关联和提交邮箱，修复后重跑失败任务。暂无成功生产版本，无回退。正式域名、已安装 PWA、音频及计次待复测。专业安全审核和音乐版权与署名终审仍待完成。

### 2026-12-19 首次生产部署成功（UTC）

负责人确认已关联 GitHub 后，重跑 [prod-v1.0.1 失败任务](https://github.com/Vickysir/deskfit/actions/runs/50432247899)成功，未改动标签。[正式站点](https://deskfit-jet.vercel.app/) 对应提交 8a9ca313b8077746146923cf5e215cb00c92b9fa，与 test-v1.0.1-rc.1 一致。[Vercel 部署](https://vercel.com/vickysirs-projects/deskfit/LjpxLZVQowqNgA5LGAX8smmRCRuD) dpl_LjpxLZVQowqNgA5LGAX8smmRCRuD 状态 READY，首次成功，无上一生产部署。

Chrome 访问返回 200，已查看 390×844 与 1440×900 首页截图，浏览器图标与 PWA icon-192.png 逐字节一致。新会话断网刷新后完成 EP01 全程 60 秒，完成页及再次刷新后均显示今日 1 次、今日与累计各 1 分钟。手机真机音频及已安装 PWA 仍待复测，课程科学性与安全专业审核、音乐版权与署名终审待完成。

### 2026-12-19 EP02 本地开发

素材及产品方分发确认已推送至 main（d120662、9be06ba），见[许可记录](../assets/music/EP02/LICENSE.md)。保留 V4 HTML 及原始 MIDI、缩编 MIDI、MP3，生产构建中的 MP3 与交付文件逐字节一致。未更改线上版本。

新增课程入口、六段 SVG 跟练、左右脚独立提示、提前两秒切换提示和按课程恢复。通过 Lint、格式、类型、16 项测试及构建。Chrome 断网完成 80 秒训练，验证暂停刷新恢复、配乐开关、完成一次计次、返回 EP01 切换为 60 秒音轨。另以第 51 秒快照恢复，音轨从约 51.002 秒开始。拦截 MP3 请求时仍能跟练。查看 320×568、390×844、1440×900 截图，调整右脚文字配色与短屏操作区。真机听感、系统中断、已安装 PWA 升级和专业安全审核待验收。

### 2026-12-19 EP03 肩颈舒缓

基线 cc98bae。交付包在仓库外解压，未覆盖根 README。课程文档仅相差研发入口链接，图标和编排初始内容一致。保留原始 V4、两版 MIDI 和 MP3，[核查记录](../assets/music/EP03/LICENSE.md)。根据负责人确认，肩胛和下巴均按 V4 每组收、停、回正、静止各 1 秒，更新了原 JSON 与课程文档。保留镜像坐姿、固定双手及四种辅助视图，未加入跳段、语音或独立计时器。

工程检查通过，含 ESLint、Prettier、TypeScript、21 项测试及生产构建。产物 MP3 与交付版逐字节一致。Chrome 完整播放 V4 并采集七段截图，逐段核对主视图、辅助视图与提示。正式实现离线通过七段，暂停、模拟 pagehide、刷新恢复、关闭及重启配乐后完成。采样 10 次 Web Audio 时钟相对页面进度差值在 −14 至 +19 ms 之间，不包含硬件输出延迟。320×568、390×844、1440×900 视口各离线完成一次并写入 64 秒。首页图标和锁均测得 32×32px，已复查窄屏滑杆和视图尺寸。

尚需真机试听及跟练、真实来电和锁屏测试、已安装 PWA 升级验证、科学性与安全专业审核。未打标签或部署，未通过正式发布审核。

最终构建回归中，EP01、EP02、EP03 均通过启动、暂停、刷新后主动恢复及提前退出不计次。首次尝试阻断音乐未复现失败，随后在无 Service Worker 的独立上下文确认 MP3 被拦截，EP03 提示配乐不可用并继续跟练。

### EP03 真机测试候选 test-v1.2.0-rc.1

产品负责人已确认 [EP03 改编及同步视听内容的共享范围](../assets/music/EP03/LICENSE.md)，同意发布至 [GitHub Pages 测试站](https://vickysir.github.io/deskfit/)。本次仅供真机验收，不改动 release 或 Vercel 正式环境。
