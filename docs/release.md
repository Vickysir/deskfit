# DeskFit 发布与回退

| 用途 | 源码分支 | 手动推送的标签示例 | 目标 |
| --- | --- | --- | --- |
| 日常迭代和手机验收 | main | test-v1.0.0-rc.1 | GitHub Pages |
| 正式发布 | release | prod-v1.0.0 | Vercel Production |

[发布工作流](../.github/workflows/release.yml)仅监听新建的环境标签。普通分支推送、合并、本地打标均不发版。标签指向提交，工作流检查提交与对应远程分支头一致，再执行 npm ci 和 npm run check。分支头相同时，标签前缀决定部署目标。

## 一次性启用

1. 将工作流合入远程 main。GitHub 仓库 Settings → Pages → Source 切至 GitHub Actions，旧 gh-pages 分支只保留历史。迁移前旧分支仍是发布源，避免直接写入。允许 github-pages 环境接收 test-v* 标签。
2. 在个人账户建立 DeskFit 项目，确认 [Hobby 使用条件](https://vercel.com/legal/terms)、项目归属、正式域名及首发撤站方案。使用 Node.js 24、Vite、仓库根目录和 dist。关闭 Vercel Git 自动部署，使用独立项目，仅通过正式标签部署。
3. 在 GitHub Settings → Environments 创建 production，只允许 prod-v* 标签。作为环境密钥保存 VERCEL_TOKEN、VERCEL_ORG_ID、VERCEL_PROJECT_ID。令牌仅交给正式部署步骤。限制两个标签前缀的创建权限，禁止移动或删除发布标签。
4. 首个测试标签成功后记录 Actions 链接和部署结果，再进行真机验收。正式发布前核对 [EP01 审核记录](courses/EP01-review.md)、上一生产部署及发布负责人确认。

## 每次发布

在干净工作区操作。以下版本号为示例，每次仅推送一个新标签。

### 测试

```sh
git switch main
git pull --ff-only origin main
git tag -a test-v1.0.0-rc.1 -m "DeskFit 1.0.0 RC 1"
git push origin refs/tags/test-v1.0.0-rc.1
```

完成[真机清单](progress.md)并记录测试标签、SHA 和结论。修复回到 main，下一轮递增 rc 序号。

### 正式

从已验收标签推进 release，避免带入 main 后续提交。首次使用 git switch -c release test-v1.0.0-rc.1 建立分支，后续使用以下前四行同步已有分支。无法快进时停止，先解决分歧并重新测试。

```sh
git fetch origin --tags
git switch release
git pull --ff-only origin release
git merge --ff-only test-v1.0.0-rc.1
git push origin release
git tag -a prod-v1.0.0 -m "DeskFit 1.0.0"
git push origin refs/tags/prod-v1.0.0
```

发布后从正式域名和已安装的 PWA 分别复测训练、音频、计次及缓存升级。GitHub Pages 与正式域名的本地数据独立。

## 回退

出现白屏、关键引导丢失、无法中断或统计写错等严重问题时，暂停发布。已有上一生产版本时，在 Vercel 项目中选择 Instant Rollback，核实目标 URL。Hobby 仅支持上一生产部署。首发无历史版本时，按预先确认的方式暂停访问，修复后重新验收。回退后联网关闭并重开旧 PWA，复测缓存及历史记录。离线设备需恢复联网才能取得更新。

## 发布记录字段

日期、版本、源码 SHA、Pages 提交、测试及正式标签、真机结果、审核记录、发布确认人、正式域名及部署 ID、上一部署 ID、复测结论、遗留问题和回退结果。

参考 [Git 自动部署配置](https://vercel.com/docs/project-configuration/git-configuration)、[GitHub Pages 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)、[即时回退](https://vercel.com/docs/instant-rollback)。
