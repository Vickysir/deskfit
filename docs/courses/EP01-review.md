# EP01 眼部休息 · 资料核验档案

核验对象为[课程配置 v1](../../src/exercises/eyeRest.ts)，源码基线 [48cac88](https://github.com/Vickysir/deskfit/commit/48cac887dfd056c1b2255234e32e3b25151d47c6)，对应 [Pages 测试构建 92e2075](https://github.com/Vickysir/deskfit/commit/92e207578e45045bfae5141b6a8064d67691e23f)。资料整理与代码核对由 Codex 完成。专业审核与发布确认见文末。

## 动作依据和安全提示

课程面向能坐稳、有远眺目标的屏幕办公人群，目的是短暂离屏休息。美国验光协会建议使用电脑时经常眨眼，每使用屏幕 20 分钟，向约 20 英尺（约 6 米）外看 20 秒。该建议支持眨眼和远眺的方向，未给出本课的完整组合或治疗效果。资料来源为 [AOA《User Companion Guide》2024，第 2 页](https://www.aoa.org/AOA/Documents/Eye%20Deserve%20More/AOA%20User%20Companion%20Guide%202024.pdf#page=2)。

| 环节 | 当前实现 | 依据与待复核事项 |
| --- | --- | --- |
| 准备 3 秒 | 坐稳，自然呼吸，提前寻找远眺目标 | 操作准备时间，单独计时 |
| 0–15 秒 | 自然完整眨眼，避免用力 | 经常眨眼有资料支持。15 秒为产品设定，插画仅作示意，用户自行掌握频率 |
| 15–45 秒 | 看向约 6 米或更远处，持续 30 秒 | 距离参考 AOA，30 秒为产品设定。未验证延长时间的额外收益 |
| 45–60 秒 | 轻闭双眼，自然呼吸 | 15 秒及其在组合中的作用待专业复核 |

已核对[说明弹窗](../../src/components/EyeRestCard.tsx)与[课程文案](../../src/exercises/eyeRest.ts)。开始前提示坐稳、不要按压眼球、不适时停止，提示关闭手机静音模式并确认声音可听。远眺和闭眼由语音、短音引导，听不到时提示暂停并安排可靠提醒。当前文案无恢复视力、改善近视等疗效承诺。

[项目安全原则](../exercise-science.md)列出疼痛、明显不适或视力异常时停止，必要时就医。弹窗采用“不适请停止”的简写。请专业审核人确认是否需要列明具体停止条件、适用限制及禁忌，复核完整时序及无远眺目标时的引导。

## 配乐来源与许可

曲目为 Johann Pachelbel 的《Canon in D Major》，使用 Kevin MacLeod（incompetech.com）的录音，ISRC 为 USUAN1100301。作者对该版本标注 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。[作者曲目页](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100301) · [原始 MP3](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Canon%20in%20D%20Major.mp3)

依据[许可正文第 2、3 节](https://creativecommons.org/licenses/by/4.0/legalcode.en)，许可范围为全球，允许复制、分享、改编及商业使用。DeskFit 的用途包括剪辑、网页分发和 PWA 离线缓存。对外分享应保留作者及随附声明、来源、许可链接和修改说明，避免暗示作者背书或对接收者附加许可限制。

| 核对项 | 结果 |
| --- | --- |
| 原件 SHA-256 | `9377b058b8c132d87e977f6c1a7686b18c59e5f3a0ae457cd39005680363fadc`，复算与下载记录一致 |
| [项目节选](../../src/assets/canon.m4a) SHA-256 | `8e56f8a3017d3c626a8c809b2367f94b622d98fbbeb2919a5fd1d405e2996b3d` |
| 加工记录 | 原曲 00:36–01:36，淡入 1 秒、淡出 3 秒，转码 AAC。文件实测 60 秒、44.1 kHz、双声道 |
| 署名展示 | [播放器](../../src/components/MusicControls.tsx)显示 Kevin MacLeod、CC BY 4.0、节选及淡化。作者名链接到曲目页，许可名链接到协议。关闭音乐后仍显示署名 |
| 仓库留档 | [README](../../README.md) 和 [音乐系统](../music-system.md) 保留作者、许可和修改说明。发布前核对正式站页面与实际分发文件 |

## 复核记录

| 事项 | 当前状态 | 复核人、日期、结论与依据 |
| --- | --- | --- |
| 课程参数、适用范围与安全提示 | 待专业审核 | 待填写 |
| 正式分发版本、目标地区和署名 | 测试版资料核对完成，待发布复核 | 待填写 |

后续变更课程时序、提示文案、录音版本或署名展示时，追加对应提交、变更点和复核结论，保留以上基线。
