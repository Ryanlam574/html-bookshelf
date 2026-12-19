# 📚 我的书架

个人 HTML 教程与研究文档的私有书架:**GitHub 私有仓库存文件 + Cloudflare Pages 部署 + Cloudflare Access 门禁(仅本人可见)**。

## 目录结构

```
html-bookshelf/
├── index.html      # 书架目录页(六大分类 + 搜索)
├── README.md
├── .gitignore
└── *.html          # 42 本"书",全部英文文件名
```

分类对应关系(原名 → 仓库名)见 `index.html` 中的 BOOKS 数组。

六大分类:
- 🛒 DTC 独立站(7 本)
- 📦 亚马逊运营(3 本)
- 🎯 广告投放(5 本)
- 💰 经济与数据(8 本)
- 🗂️ 理工 · 计算 · 中医(6 本)
- 🧩 项目实战 · FeelCosy × 洗脸巾(13 本)

## 首次部署

1. **建 GitHub 私有仓库**:GitHub → New repository → 名称如 `html-bookshelf` → 选 **Private** → 不要勾选初始化 README
2. **推送**:
   ```bash
   cd ~/html-bookshelf
   git remote add origin git@github.com:<用户名>/html-bookshelf.git
   git push -u origin main
   ```
3. **Cloudflare Pages**:Workers & Pages → Create → Pages → Connect to Git → 选中该仓库 → 构建命令留空、输出目录留 `/` → Deploy,得到 `xxx.pages.dev`

## 加"仅本人可见"门禁(Cloudflare Access)

1. Cloudflare 后台 → Zero Trust(首次起团队名,选 Free 计划,50 用户内免费)
2. Access → Applications → Add → **Self-hosted**,域名填 `xxx.pages.dev`
3. 策略:Allow → Include → **Emails** → 填自己的邮箱
4. 登录方式选 Email OTP(验证码发邮箱),之后访问任何页面都需先通过验证

## 新增一本书

```bash
cd ~/html-bookshelf
cp ~/新教程.html new-book-slug.html   # 拷入并取英文文件名
# 在 index.html 的 BOOKS 数组加一行:
# {cat:"dtc", file:"new-book-slug.html", title:"标题", desc:"一句话简介"},
git add new-book-slug.html index.html
git commit -m "add: 新教程"
git push    # Cloudflare Pages 自动重新部署,约 1 分钟生效
```

## 注意

- `amazon-ads-training.html`(训练台)的 AI 教练面板依赖本地代理 `~/智谱代理.py`(localhost:8787),手机/外网访问时 AI 对话不可用,其余功能正常
- 单文件上限:GitHub 100 MB / Cloudflare Pages 25 MB(当前最大 amazon-ads-study.html 约 1.3 MB,均安全)
- 源文件仍保留在 `~` 原位,此目录是部署副本
