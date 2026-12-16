# 松果谷 · 春日小镇

**[进入春日小镇 ↗](https://z-hnan.github.io/pinecone-valley-world/)** · [日历](https://z-hnan.github.io/pinecone-valley-world/#days) · [画廊](https://z-hnan.github.io/pinecone-valley-world/#art) · [松果谷宇宙](https://z-hnan.github.io/pinecone-valley/#universe) · [引擎主页](https://z-hnan.github.io/pinecone-valley/)

[运行记录](https://github.com/Z-HNAN/pinecone-valley-world/actions) · [插画协作](AGENTS.md)

世界事实保存在 state/world.json。每次从 main 完整存档继续。engine.lock 固定 [引擎](https://github.com/Z-HNAN/pinecone-valley) 的发布版本与提交。最初的 checkpoints 分支仅供归档。

## 首次启用

- Pages 从本仓库 gh-pages 分支根目录发布。Town Pages 读取 main，将网站产物同步到 gh-pages 并请求构建。不要手工修改产物。线上 revision.txt 对应发布的世界提交。
- 确认没有其他调度推进本世界后，在 Settings → Secrets and variables → Actions 中保存 DEEPSEEK_API_KEY。缺密钥时定时任务在占用时段前退出。暂停时将 Actions 变量 ENABLED 设为 false，恢复时设为 true，未设置默认开启。
- 升级提案需要 Settings → Actions → General 允许 GitHub Actions 创建 PR。每周二检查稳定版本，也可手工运行 Check engine releases。校验三天 mock 和站点构建后才提出 PR。合并前检查来源、兼容性与锁定 SHA。若受限可直接为 engine.lock 提交升级 PR，等待 World compatibility。

## 日常维护

在 Actions 中手动运行 World status 可查看调度开关、模型密钥是否已配置、Pages、最近成功时间和待补图清单。检查只读，不调用模型，不校验余额或密钥有效性。

北京时间 00:07、06:07、12:07、18:07 计划运行 Valley，可能延迟。每六小时时段最多一次，错过不补。每轮最多 24 个模型请求，失败也可能产生费用。连续三轮未完成会暂停。排查后保留 runs/heartbeat 第一个数字，将第二个数字重置为 0。不要用重跑补生成。

每十个世界日检查 Note。若 runs/inbox.json 显示 waiting_note，在 Valley 选择 main、对应编号或 skip，并填写 ticket。新居民参考图预先放在 reviews/<ticket>-<编号>.png。48 小时未处理时优先采纳已有居民兴趣，否则跳过。记录决定后下个时段再推进。world.config.json 可调整审阅策略。

主动让 Codex “检查这个世界，补全缺失插画并提交发布”即可。只有图稿时先发布文字，PNG 提交后自动重建画廊。用 `node scripts/art-status.mjs` 检查缺图。网站构建使用最新 main，发布失败不影响已保存的世界。变更 Pages 配置后可单独运行 Town Pages。

对世界进行试跑请在引擎仓库执行 `npm run simulate -- --from-world ../pinecone-valley-world --ref HEAD --days 3`，无需密钥。
