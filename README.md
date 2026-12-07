# 范许一 · 个人工作台

这是一个不需要构建的 GitHub Pages 静态主页。没有 JavaScript、远程字体、统计脚本或联系表单。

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

### 发布第一条随记

目前 `#notes` 只显示空状态。用下面的结构替换 `.notes-empty`，将小节标题换成例如「随记」，再填写确认可以公开的内容。图片整行可删除，只保留文字也可以。以后复制 `article.note-card` 添加条目。

```html
<div class="notes-grid">
  <article class="note-card">
    <img src="./assets/images/note-example.webp" width="960" height="540" alt="照片的真实内容" loading="lazy">
    <div class="note-copy">
      <h3>随记标题</h3>
      <p>随记正文。</p>
    </div>
  </article>
</div>
```

发布前复核新增内容和图片，避免把完整简历、个人联系方式、住址或未经同意的第三方信息放进站点或仓库。