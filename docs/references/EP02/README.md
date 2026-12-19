# EP02 研发交付入口

先读 AGENTS.md、现有架构及 [课程规范](../../courses/EP02-ankle-pump.md)。本目录提供已验收 V4 的动作时间轴与图标；不代表生产实现完成。

- choreography.json：六段编排；single 段 8–16 秒左脚、16–24 秒右脚；offset 段两侧各从自身起点计算周期。
- course-icon.svg：确认图标，24×24 viewBox，32px 展示，保持现有卡片布局。
- 视觉：深色极简，完整侧面坐姿，手放大腿，左上角双脚辅助示意。EP02 卡片深橄榄色 #293320，强调色 #C8F65B；标题踝关节屈伸，莫扎特·土耳其进行曲，轻快·活力·80 秒。
- [V4 原型](prototype-v4.html)保留首次验收的 TimGM6mb 录音。原始与缩编 MIDI 均已归档。当前播放器使用 DeskFit_EP02_audio_upgrade.zip 中的 Upright Piano KW 响度匹配 B 版。核对音色时请使用当前 MP3，详见[版本、许可与校验记录](../../../assets/music/EP02/LICENSE.md)。

## 开发流程
先检查现有架构，列出实现方案、变更文件、测试计划和风险，确认后编码。Music Choreography 为数据驱动的课程类型，复用 Training Engine，避免独立计时器和过度抽象。保留 EP01、现有发布流程及 PWA 能力。测试 lint、typecheck、test、build 和真实浏览器跟练。段落跳转仅供内部测试。不擅自部署。

## 发布门禁
当前音源的许可核查见上方记录。专业科学审核、动作准确性及正式设备验收仍待完成。单人体验 9/9 通过，不等于发布批准。
