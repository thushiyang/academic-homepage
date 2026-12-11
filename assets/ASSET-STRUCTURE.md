# 资源目录规范

以下路径相对于网站源码根目录。正式资源按栏目归档，公共资源保持共享。

| 目录 | 内容 |
| --- | --- |
| `assets/sections/home/profile/` | 主页头像 |
| `assets/sections/home/cv/` | CV 下载文件 |
| `assets/sections/home/hero-images/` | 背景视觉资源 |
| `assets/sections/research/module-1/` 至 `module-6/` | 六个研究模块，各含 covers/ 和 figures/card-N/ |
| `assets/sections/research/animations/overview/` | 研究模块动画 |
| `assets/sections/research/animations/branches/` | 主页与研究共享的分支动画 |
| `assets/sections/research/framework/` | 研究框架图 |
| `assets/sections/projects/covers/` | 项目封面，details/ 内为细分封面 |
| `assets/sections/publications/covers/` | 论文分类封面 |
| `assets/sections/patents-software/covers/` | 专利与软件分类封面 |
| `assets/sections/service/covers/` | 学术服务分类封面 |
| `assets/sections/news/media/` | 新闻材料，按 awards/events/institutions 等继续分类 |
| `assets/shared/journal-covers/` | 新闻和论文共用的期刊封面 |
| `assets/logos/` | 跨栏目共享机构和项目标志 |
| `assets/js/`、`assets/styles.css` | 全站共享运行代码和样式 |
| `assets/source-materials/` | 按 home/research/projects/shared 分类的原图、候选图、预览、拼图及修改前版本 |
| `assets/_archive/` | 已有历史脚本，保持原样 |

源材料保留原文件名及可追溯的内部路径，不因当前未引用而删除。新闻来源材料如 media/raw-pages/ 也保留。历史快照内的旧路径不改写；逐文件映射见 `review-artifacts/maintenance/2026-12-12-structure/files.md`。

发布目录仅对原先已有资源做对应重排，不把源码源材料整树新增到发布目录。新增栏目资源放入对应 sections 子目录；移动后同步更新 HTML、CSS、JS 引用，运行 `tools/check_project_structure.py`。
