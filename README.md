# 范许一 · 个人工作台

这是一个不需要构建的 GitHub Pages 静态主页。正文不依赖 JavaScript；一小段脚本会加载已经上传的随记照片。没有远程字体、统计脚本或联系表单。

## 本地预览

在仓库根目录运行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

浏览器打开 <http://127.0.0.1:8000/>。GitHub Pages 可直接从所选分支的 `/ (root)` 部署；`.nojekyll` 让 Pages 原样提供 HTML、CSS 和图片。站内资源用相对路径，从根路径或子目录都能打开。

## 更新内容

- **简介和联系**：在 `index.html` 里修改首屏 `.hero-copy`、末尾 `#contact`（以及首屏 GitHub 链接）。如果改了简介主题，同时更新 `<meta name="description">`。
- **项目**：复制 `#projects` 里的一个 `article.project-card`，改标题、介绍、`time` 的机器可读日期和显示日期、分类、配图以及编号。配图是示意，不是项目截图或实验数据。没有图片时可以删除整个 `.project-visual`；文字卡会正常显示。项目链接只在有真实、可公开的地址时添加。
- **图片**：放在 `assets/images/`，采用短横线英文文件名，优先使用体积较小的 SVG、WebP 或 JPEG。用 `./assets/images/文件名` 引用，填写图片实际宽和高，让页面预留空间。图中有正文没覆盖的信息时填写有意义的 `alt`；纯装饰可留 `alt=""`。公开照片前检查画面内容及 EXIF 等元数据。
- **样式**：配色、间距、移动端布局集中在 `assets/site.css`。

### 添加实验详情页

1. 复制 `experiments/aubo/index.html` 到 `experiments/新实验短名/index.html`。保持目录层级不变，`../../` 返回主页、`../../#projects` 返回首页项目区，`../../assets/` 引用共享资源；这样在站点根路径和仓库子路径下都可用。
2. 更新页面标题、`description`、正文标题、日期、分类和简介。把「实验记录」下的占位文字替换成可公开的过程或结果。顶部配图可替换或删去；正文里的图片和可选视频有注释示例，把素材和页面放在同一目录，用 `./文件名` 引用。填写图片宽高、替代文字和图注；有视频解说时附字幕，没有视频就保留注释，不显示播放器。
3. 在首页 `#projects` 中，为对应卡片复制 AUBO 卡片的「查看实验详情」链接，将 `href` 改为 `./experiments/新实验短名/`，并更新 `aria-label` 中的实验名称。本地打开首页，确认能从卡片进入详情，再返回首页项目区。

### 上传随记照片

先把图片重命名为下表中对应的文件名，然后去 GitHub 打开 [澳门照片目录](https://github.com/YIKATO/yikato.github.io/tree/main/assets/images/notes/macau) 或 [随心抓拍目录](https://github.com/YIKATO/yikato.github.io/tree/main/assets/images/notes/snapshots)，点击 **Add file → Upload files**。选好文件后点击 **Commit changes**，保存到 `main`；等 Pages 部署完成，刷新 [随记](https://yikato.github.io/#notes) 即可。下表已经和条目配对，上传后无需改网页。

| 目录 | 条目 | 文件名 |
| --- | --- | --- |
| `macau` | 开卷考 | `2025-11-25.jpg` |
| `macau` | 麦当劳排队号码 | `2025-11-28.jpg` |
| `macau` | 手撕包菜 | `2025-12-02.jpg` |
| `macau` | 清晨的信号灯 | `2025-12-09.jpg` |
| `macau` | 圣诞照片 | `2025-12-12-01.jpg` |
| `macau` | 卫戍协议游戏截图 | `2025-12-12-02.jpg` |
| `snapshots` | 阴天的校园 | `2025-12-02.jpg` |

现有槽位要求实际的 JPEG 格式和小写 `.jpg` 扩展名。如果是 PNG、HEIC 等，请先导出为 JPEG，不能只改后缀。命名用 `YYYY-MM-DD.jpg`；同一目录同一天有多张时，用 `YYYY-MM-DD-01.jpg`、`YYYY-MM-DD-02.jpg` 区分。不同目录同名不冲突。没上传或打不开时，条目只显示「照片待补」等提示。

### 添加新随记

在 `index.html` 的 `#notes` 下更新对应栏目。「海南」「书籍」「动漫」「游戏」和「MySQL」已有空状态，可以用真正的条目替换。复制相应的 `article.note-card`，修改标题、日期和正文；日期的 `<time datetime>` 用 `YYYY-MM-DD`。没有图片时可以省略 `figure`。新日期的照片需要在新条目的 `figure.note-photo` 上设置 `data-photo`（相对路径）；目前只有上表七个文件可直接上传并出现。图片有额外信息时，可把真实的替代文字写到同一个 `figure` 的 `data-alt`。

这里是公开仓库。上传前检查照片里有没有姓名、学号、人脸、二维码、定位等不想公开的内容，也可以先移除 EXIF 中的位置数据。