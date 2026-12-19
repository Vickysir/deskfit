# EP02《土耳其进行曲》素材来源与分发核查

## 当前录音 · B 版

2026-12-19 接收产品负责人通过 A/B 试听和完整跟练验收的响度匹配版。沿用原缩编 MIDI（Git blob `d9aadf9427f385f96abad5aefd632afeb1942fba`）。按交付说明使用 Upright Piano KW。直接采用交付的 MP3，未重新编曲、渲染、剪辑或调速。48 kHz 双声道、192 kbps，帧时长 80.040 秒，3,840,000 个有效采样帧对应 80 秒。

- 当前 `deskfit-turkish-march.mp3` 的 SHA-256 为 `8606e1cd3bf723116fac1deb5f5a2e963a3eb819965fd6b4b3f2e0d15e0ff5f5`。
- [FreePats Upright Piano KW](https://freepats.zenvoid.org/Piano/acoustic-grand-piano.html#UprightKW) 由 Gonzalo 与 Roberto 录制，Roberto 处理。已核对[官方 2022-02-21 SF2 包](https://freepats.zenvoid.org/Piano/UprightPianoKW/UprightPianoKW-SF2-20220221.7z)内的 readme.txt 和 cc0.txt，音色库采用 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。仓库不分发 SoundFont。
- 所用音色依据交付说明，无法仅凭 MP3 反推出渲染用的具体文件。CC0 声明针对音色库，不将 DeskFit 缩编或成品录音另行标为 CC0。

## 作品与 MIDI

- W. A. Mozart，《Rondo alla Turca》，K. 331 第三乐章。[Mutopia 作品 108](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=108) 标注 Public Domain，版本 Mutopia-2015/08/13-108，维护者 Rune Zedeler 和 Chris Sawer。
- `original.mid` 与 [Mutopia 原始 MIDI](https://www.mutopiaproject.org/ftp/MozartWA/KV331/KV331_3_RondoAllaTurca/KV331_3_RondoAllaTurca.mid) 逐字节一致。
- `deskfit-turkish-march.mid` 为产品方交付的 DeskFit 缩编版，课程设定为 120 BPM、2/4 拍、80 秒。原谱的公有领域标注不自动涵盖缩编、采样或录音。

## 历史录音 · EP02 V4（升级前）

交付记录指明使用 TimGM6mb。包内没有音色库文件、版本校验值或渲染日志，无法由 MP3 独立确认所用版本和具体采样。

[MuseScore 手册](https://musescore.org/en/node/101) 与 [Debian 版权档案](https://metadata.ftp-master.debian.org/changelogs/main/t/timgm6mb-soundfont/stable_copyright) 将 TimGM6mb.sf2 列为 GPL v2。后者记录 © 2004 Tim Brechbill、© 2010 David Bolton，采样来源包括自行制作、公有领域及 GPL 素材，未逐项标明本录音使用的采样许可。

[GPL v2 第 0 条](https://spdx.org/licenses/GPL-2.0-only.html) 将输出是否受约束与其内容是否构成基于受许可作品的作品联系起来。音色库含采样，不能仅凭渲染程序的许可推断录音可自由分发。上述资料未见明确覆盖该录音的输出例外，也不足以认定所有渲染作品均禁止分发。

初次核查建议取得覆盖所用采样、录音独立下载、HTML 内嵌及 Web/PWA 缓存分发的授权依据，或由版权复核人结合实际音色版本、采样来源与发布方式确认适用条件。若按 GPL 分发，先核实授权范围并落实适用的许可文本、署名和对应源文件等义务。

## V4 历史交付文件校验

以下均为原包 SHA-256。V4 原型未修改，其内嵌音频与升级前的独立 MP3 逐字节相同。旧版独立 MP3 可从提交 `4b2f71a` 取回。MP3 为 44.1 kHz 双声道、192 kbps，容器估算约 80.039 秒。课程有效时长以编排的 80 秒为准。

| 文件 | SHA-256 |
| --- | --- |
| original.mid | `c14299cbdd34c8b2081da84dc06519ef8a52a0d589ee53c758d28b8e3d727d1c` |
| deskfit-turkish-march.mid | `09c7a934ca0f81d1b451304fd4ba17b95f2b48c08b84f5c48b887c57354607ef` |
| deskfit-turkish-march.mp3 | `8f2620c1baaf6c9ef4de9c3b1c0a014cdbe7b535ec94610f253af72d9b925055` |
| docs/references/EP02/prototype-v4.html | `72c45e8f0dc0d10ef76c44d9f29a118431d497625b7cbd18a23b9ca1d4042204` |

## V4 历史验收记录

产品负责人已确认使用交付的原音乐与 V4 原型开展 EP02 开发。2026-12-19，产品负责人在交付会话中明确确认公开分发范围包括原 MP3、内嵌音频的 V4 HTML 及 PWA 缓存，并同意将完整素材推送至 main。确认针对上表校验值对应的版本。此项依据为产品方确认，未收到另附的采样授权文件，不扩展至音色库本体或其他录音。
