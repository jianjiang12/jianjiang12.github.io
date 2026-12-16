# Jiang Group 网站维护手册

用 VS Code 的 **Remote - SSH** 连接服务器，打开服务器上已有的 `toha-example-site` 文件夹（如重新克隆，默认文件夹名为 `jianjiang12.github.io`）。在 VS Code 里选择「终端 → 新建终端」，应能看到本目录的 `site` 和 `hugo.yaml`。按 `Ctrl+P` 可输入下文的文件路径直接打开。

```bash
git status -sb
./site start
./site status
```

浏览器查看[英文首页](http://127.0.0.1:1313/)和[中文首页](http://127.0.0.1:1313/zh-cn/)。保存源文件即可刷新预览。若页面打不开，检查 VS Code「端口」面板是否转发了远端 `1313`，使用面板显示的本地地址。其他连接方式见 [INTRO.md](INTRO.md)。

按任务查阅 [增删成员与头像](#成员与头像) · [研究和新闻](#添加研究文章或新闻) · [论文清单](#维护论文清单) · [首页与资源](#首页导航资源与邮件) · [发布](#检查提交与发布) · [恢复误改](#恢复误改)。

用 `Ctrl+Shift+V` 可以在 VS Code 中预览这份手册。日常编辑只需修改 `data/`、`content/` 和 `assets/images/` 中的源文件。Hugo 每次重新构建都会覆盖 `public/` 里的文件。

## 成员与头像

在[中文成员页](http://127.0.0.1:1313/zh-cn/members/)或[英文成员页](http://127.0.0.1:1313/members/)查看效果。[正式名单](data/members.yaml)按 `faculty` 教师、`phd` 博士生、`ms` 硕士生、`bs` 本科生、`alumni` 毕业成员的顺序排列。导航栏和成员页共用这份名单。

每位成员可以先只填写中英文姓名。缺少照片时使用通用头像，未填写的邮箱和简介会自动隐藏。确认资料后，在相应姓名下补充 `photo`、`email` 和 `bio` 即可。预览与正式网站共用这份名单。

也可以在 `photo` 中选用现成的示意头像。马尾、短发和长发分别对应 `avatar-ponytail.png`、`avatar-bob.png` 和 `avatar-long.png`。改用本人照片时，把新文件放入 [assets/images/members/](assets/images/members/)，只替换该成员的 `photo` 文件名。保留原插画供其他成员使用。

### 新成员加入

1. 准备本人同意公开的头像，放在 [assets/images/members/](assets/images/members/)，例如 `new-member.jpg`。建议使用正方形 JPG 或 PNG，面部居中，四周留白。网站会将图片显示为圆形。
2. 打开 [data/members.yaml](data/members.yaml)，找到对应组。下例展示硕士生分组的完整结构。已有成员时，只复制从 `    - en:` 到简介末尾的部分，粘到同组最后一人下方，与上一人的短横线对齐。若分组为空，将 `people: []` 改成 `people:` 后再添加成员。

```yaml
- id: ms
  en: MS
  zh-cn: 硕士生
  people:
    - en: "English Name"
      zh-cn: "中文姓名"
      photo: new-member.jpg
      email: name@example.org
      title: {en: "Master’s student", zh-cn: "硕士研究生"}
      bio:
        zh-cn: "用一两句话介绍研究方向和使用的方法。"
        en: "Describe the research question and methods in one or two sentences."
```

3. 替换示例文字和邮箱。若暂时没有照片，去掉 `photo` 一行即可使用通用插画。若不公开邮箱，去掉 `email` 一行。保存后打开对应分类，检查姓名、头像、邮件地址和两种语言的简介。**正式名单中填写的资料在发布后对所有人可见。**

| 可选字段 | 填写方法 |
| --- | --- |
| `title` | 中英文职称或身份。若分类名已足够说明身份，可省略。 |
| `page` | 站内个人页路径，例如江健老师的 `page: /profile`。系统自动选择对应语言并添加站点前缀。 |
| `url` | 外部个人主页完整网址。与 `email` 保持相同缩进。有 `page` 时优先使用站内页面。 |
| `author` | 如 `author: Jian Jiang`。须与论文作者拼写一致，填写后出现「论文」按钮，可直接查看该人的论文。 |

### 江健老师的教师主页

首页的「教师主页」和成员卡片的「个人主页」都通向[站内中文页](http://127.0.0.1:1313/zh-cn/profile/)或[站内英文页](http://127.0.0.1:1313/profile/)。编辑 [content/profile/](content/profile/) 下的 `index.zh-cn.md` 和 `index.md` 可修改研究简介和指导信息。

- 姓名、单位、职务、办公地址分别由 [中文资料](data/zh-cn/author.yaml) 和 [英文资料](data/en/author.yaml) 提供。
- 教育与工作经历共用首页的 [中文履历](data/zh-cn/sections/about.yaml) 和 [英文履历](data/en/sections/about.yaml)。研究方向由研究文章自动生成。
- 江健老师的照片和邮箱在 [data/profile.yaml](data/profile.yaml) 中修改一次即可，成员卡片和站内教师主页会同步更新。`photo` 只写文件名。

### 毕业、调整排序和删除

- **毕业或转组**时，把该人从 `- en:` 开始的完整记录剪切到目标组的 `people:` 下，并更新身份和简介。若目标组为空，先将 `people: []` 改为 `people:`。
- **调整顺序**时，在组内移动整条记录。成员会按文件顺序显示。
- **移除成员**时，删掉该人的完整记录。若原分组已无成员，将该组改回 `people: []`，保留分组标题和 `id`。头像文件不再被任何人引用时，可一并移除。移除成员不会删除论文的作者署名。

## 添加研究文章或新闻

在 [content/posts/](content/posts/) 下新建一个文件夹，每篇文章单独一个。目录名用小写英文、数字和短横线，例如 `ice-phase-diagram`。它决定文章的网址，发布后尽量保持不变。**同一目录放两份文件**，`index.md` 是英文，`index.zh-cn.md` 是中文。保留上层的 `_index*.md`，它们是文章列表页。

下面四个示例均可直接复制，开头和结尾的 `---` 要保留。两种语言共用相同的栏目、排序、日期和封面，只需分别写标题、卡片摘要和正文。

### 研究文章

新建 `content/posts/ice-phase-diagram/index.md`。

```markdown
---
title: "A phase diagram for monolayer water"
summary: "How does pressure change the arrangement of water molecules in a narrow slit?"
channel: research
category: research
weight: 5
art: ice
draft: true
---

## Mapping the phases

We vary the temperature and pressure to find where different forms of ice appear.

[Read the paper](https://doi.org/10.1038/s41467-023-39829-z)
```

在同一目录新建 `index.zh-cn.md`。

```markdown
---
title: "单层水的相图"
summary: "在只有一层水分子厚的狭缝中，压强会怎样改变水分子的排列？"
channel: research
category: research
weight: 5
art: ice
draft: true
---

## 绘制相图

我们改变温度和压强，寻找不同冰相出现的条件。

[阅读论文](https://doi.org/10.1038/s41467-023-39829-z)
```

研究文章可省略日期。首页、研究下拉菜单和[研究列表](http://127.0.0.1:1313/zh-cn/posts/#research)按 `weight` 从小到大排列。调整顺序时，两份文件一起改。

四个主要研究方向的 `weight` 为 1 至 4。另设的[纳米限域水专题](content/posts/confined-water-and-ice/)使用 `spotlight: true` 和 `weight: 100`，在首页方向卡片下方单独显示。复制专题创建普通研究方向时，去掉 `spotlight` 并调整 `weight`。

### 新闻

新建 `content/posts/twisted-bilayer-ice-paper/index.md`。

```markdown
---
title: "Twisted bilayer ice forms in simulations"
summary: "Two layers of ice can develop a moiré pattern as water freezes."
channel: news
category: papers
date: 2025-10-01
art: crystal
draft: true
---

## Paper in Nature Communications

The two ice layers grew at an angle to each other in our simulations.

[Read the paper](https://doi.org/10.1038/s41467-025-63833-0)
```

在同一目录新建 `index.zh-cn.md`。

```markdown
---
title: "模拟揭示扭转双层冰的形成"
summary: "水在狭缝中结冰时，两层冰晶可自发形成莫尔图案。"
channel: news
category: papers
date: 2025-10-01
art: crystal
draft: true
---

## 论文发表于《自然·通讯》

模拟中，两层冰晶沿不同方向生长，形成一定的夹角。

[阅读论文](https://doi.org/10.1038/s41467-025-63833-0)
```

- 论文发表用 `category: papers`，团队动态改为 `category: updates`。`date` 填实际日期，格式为 `年-月-日`，月份和日期各两位。未来日期默认不显示，到期后需重新构建发布。
- 首页只显示最近三篇新闻。上例使用真实的较早日期，请到[全部新闻](http://127.0.0.1:1313/zh-cn/posts/#news)查看。新闻和论文清单分开维护。

### 图片、发布和删除

- **封面**可复用 [assets/images/posts/](assets/images/posts/) 中的图。例中的 `ice` 对应 `ice.png`，`crystal` 对应 `crystal.svg`。换图时把新文件放在该目录，如 `bilayer.png`，两份文章都填 `art: bilayer`，省略路径和扩展名。找不到图时会回退到首页背景。
- **正文插图**可将高清 `diagram.png` 放到文章自己的目录，在正文写 `![双层冰结构示意图](diagram.png)`。正文中的本地 JPG 和 PNG 会自动生成最大宽度为 1200 像素的 WebP，宽图还会生成 600 像素版本供小屏选择。需要精确显示线条和文字的图表建议使用 SVG。
- **准备发布**时，把两份文件里的 `draft: true` 改成 `draft: false` 或删除这一行。草稿可在服务器预览，正式构建会跳过。推送到公开仓库的草稿源码仍然可见。
- **修改**时直接改对应文件。**删除**时先在 VS Code 全局搜索目录名，更新指向它的链接，再移除该文章目录。删除共用封面前，搜索其他文章是否还引用同一 `art`。

### 网页画质与加载速度

请保留原始高清文件。Hugo 构建时生成用于网页显示的压缩副本。质量参数集中在 [hugo.yaml](hugo.yaml) 的 `params.imageQuality` 下，数值越低，压缩通常越强。调节后用 `./site build` 重新构建，检查电脑和手机的显示效果。

| 参数 | 默认值 | 用途 |
| --- | --- | --- |
| `background` | 74 | 首页湖景。浏览器按屏幕选取 960、1280、1600 像素宽或原尺寸的 WebP |
| `thumbnail` | 70 | 研究和新闻缩略图、个人主页小图、手机新闻轮播图 |
| `cover` | 76 | 文章封面、正文插图及电脑新闻轮播图 |
| `portrait` | 82 | 成员头像和个人主页照片 |

打开首页只请求当前昼夜模式的湖景。轮播中的照片先用极小的预览图占位，在轮到该条新闻前或手动选中时加载展示图。文章正文中使用外部网址的图片、动画和 SVG 保留原格式。高清源文件和文章目录都可能公开，请只放可以对外发布的材料。

## 维护论文清单

在服务器的仓库目录运行 **`./site orcid`**，可查看[江健的 ORCID](https://orcid.org/0000-0002-0579-5194) 中尚待核实的公开记录。这个命令只读取数据，用 DOI 比对论文、预印本和勘误。它不会修改站点或 ORCID，同一 DOI 的卷页变更仍需到期刊网站核对。服务器已备有该命令所用的 Python 3 和 PyYAML。

点开待核实的 DOI，按期刊页面核对作者单位、署名顺序和卷页。确认后编辑论文清单，再运行一次 `./site orcid` 检查。教师主页上的 ORCID 编号和已确认的同名作者排除列表 `orcidExclude` 均在 [data/profile.yaml](data/profile.yaml) 中维护。已排除的 2012 年二氧化硅纳米管论文无需再次处理。

两种语言共用 [data/publications.yaml](data/publications.yaml)。先搜索 DOI 防止重复。下例取自现有记录，新增时复制整段，换成新论文的数据。每条记录从顶格的 `- title:` 开始，后续字段缩进两个空格。

```yaml
- title: "Rich proton dynamics and phase behaviours of nanoconfined ices"
  authors:
    - Jian Jiang
    - Yurui Gao
    - Lei Li
    - Yuan Liu
    - Weiduo Zhu
    - Chongqin Zhu
    - Joseph S. Francisco
    - Xiao Cheng Zeng
  journal: Nature Physics
  year: 2024
  date: "2024-01-22"
  featured: true
  tags: [confinement, water, transport, machine-learning]
  citation: "20, 456–464"
  doi: 10.1038/s41567-023-02341-8
  repository: MLP-for-2D-ices
```

| 编辑内容 | 填写方式 |
| --- | --- |
| 作者 | 按论文署名顺序，每人一行。相同作者统一拼写，姓名需和成员资料的 `author` 一致，便于筛选。 |
| 年份与日期 | `year` 是卷期年份，`date` 是首次在线发表日期。`citation` 填卷号和页码或文章号。 |
| DOI 与代码 | `doi` 省去 `https://doi.org/`。`repository` 填 `jianjiang12` 下的仓库名。外部代码或数据改用 `codeUrl: https://doi.org/10.5281/zenodo.17555910` 这样的完整链接。二选一，无链接可省略。 |
| 预印本与勘误 | 同一工作只列一次。将可选的 `preprintDoi` 和 `correctionDoi` 写在期刊论文的 `doi` 下方，缩进相同，均只填 DOI。网页在该论文下显示相应链接。 |
| 代表作 | `featured: true` 加入代表作，首页按年份和日期倒序取前五篇。改为 `false` 仍保留在完整清单中。 |
| 作者高亮 | 中英文页面按 [英文姓名](data/en/author.yaml) 精确匹配并用蓝色粗体显示 `Jian Jiang`。[主题样式](assets/styles/override.scss) 中的 `--author-color` 分别设置浅色和深色模式下的颜色。请在 `authors` 中按论文原顺序填写纯文本姓名，勿加星号。首页在作者超过四位且江健位列前三时只列前三位和 et al.，论文页始终展示全部作者。 |
| 删除 | 删除该条从 `- title:` 到最后一个字段的全部行，保留下一条的 `- title:`。相关的新闻如需修改，单独编辑。 |

### 标签与筛选

现有标签见[中文配置](data/zh-cn/sections/publications.yaml)和[英文配置](data/en/sections/publications.yaml)。新增标签时，在两份配置的 `tags:` 下分别加入同名键，例如 `spectroscopy: 光谱学` 和 `spectroscopy: Spectroscopy`，然后在对应论文填 `tags: [spectroscopy, materials]`。筛选栏只显示论文实际使用的标签。

多个标签取交集，也可叠加年份、作者、期刊和代表作条件。试试[同时筛选「水与冰」和「相变」](http://127.0.0.1:1313/zh-cn/publications/?tag=water&tag=phase)。对外分享请从正式站复制筛选后的网址。

[2026 年以前](http://127.0.0.1:1313/zh-cn/publications/?year=before-2026) 对应英文选项 **Before 2026**。筛选依据是卷期年份 `year`，包含 2025 年及更早的论文。即使一篇 2026 年的论文在 2025 年就已在线发表，它仍归入 2026 年。

## 首页、导航、资源与邮件

**[打开首页](http://127.0.0.1:1313/zh-cn/)**。新访客默认使用「按当地时间」。每天 07:00 切换到日间，19:00 切换到夜间。网页读取访客设备上的当地时间，无需定位，也不使用服务器时区。切换时，网页配色和首页背景一起更新，无需刷新。

点击右上角的太阳或月亮，可以选择「浅色」「深色」或「跟随系统」。浏览器会记住选择。旧版有时会自动保存「浅色」，希望自动切换的老访客可选择一次「按当地时间」。本地预览和公开网址各自保存偏好。

要调整时段，请修改 [hugo.yaml](hugo.yaml) 中的 `params.features.theme.services`。用 24 小时制整数填写 `dayStart` 和 `nightStart`，满足 `0 ≤ dayStart < nightStart ≤ 23`。页面和下拉菜单会一起更新。`default: auto` 表示按当地时间。

### 首页轮播

首张是校园湖景。之后按日期从新到旧展示三条新闻，每 10 秒切换，点击新闻图或标题即可阅读原文。访客可以用箭头、圆点或手机横滑选图。键盘焦点在轮播控件上时，按左右方向键也能切换。手动选图会暂停，点击播放键可继续。网页切到后台、滚动到首屏以外时，计时会暂停。系统开启「减少动态效果」时默认手动播放。

- 在 [hugo.yaml](hugo.yaml) 的 `params.hero` 中修改 `intervalSeconds`。例如填 `15` 表示每 15 秒切换，填 `0` 默认暂停。修改 `newsCount` 可改变新闻条数，填 `0` 仅显示校园湖景。
- 在 [content/posts/](content/posts/) 发布 `channel: news` 的文章后，轮播自动读取标题、日期、链接及文章封面。建议选用主体靠近画面中央的横图。新闻需要在列表保留、在轮播隐藏时，给中英文文章的开头各加一行 `hideFromHero: true`，轮播将自动补上下一条新闻。
- 中文标题可按语义指定断行。例如 `heroBreak: 7` 表示在第七个字后换行，只影响轮播。省略时由浏览器排版。请在电脑和手机上都预览一次。

### 校园湖景与水分子

服务器预览中可对比 [日间手绘版](http://127.0.0.1:1313/zh-cn/?palette=shore)、[日间原版](http://127.0.0.1:1313/zh-cn/?palette=shore&water=classic)、[夜间手绘版](http://127.0.0.1:1313/zh-cn/?palette=shore-night) 和 [夜间原版](http://127.0.0.1:1313/zh-cn/?palette=shore-night&water=classic)，也可以[查看历次配色](http://127.0.0.1:1313/zh-cn/palettes/)。配色预览会固定首图，回到[普通首页](http://127.0.0.1:1313/zh-cn/)即可恢复轮播。

在 [hugo.yaml](hugo.yaml) 的 `params` 下设置浅色模式的 `background` 和深色模式的 `darkBackground`。正式构建只包含选定的两张校园底图。[手绘原子](assets/images/site/water-gouache.png)上排对应日光、下排对应月光，左列为氧，右列为氢。水分子朝向与氢键由 [SVG 模板](assets/images/site/water-network.svg) 定位，换底图时无需重画。

| 配色 | 背景文件路径 |
| --- | --- |
| 榕荫远眺（日间默认） | `images/site/xiamen-coast-shore.png` |
| 榕荫远眺（夜间默认） | `images/site/xiamen-dusk-shore.png` |
| 嘉庚广场（日间） | `images/site/xiamen-coast-jiageng.png` |
| 嘉庚广场（夜间） | `images/site/xiamen-dusk-jiageng.png` |
| 珊瑚晚霞（原版） | `images/site/xiamen-interface.png` |
| 海蓝晴昼（旧版） | `images/site/xiamen-coast.png` |
| 松绿暖金 | `images/site/xiamen-amber.png` |
| 深蓝暮色（旧版） | `images/site/xiamen-dusk.png` |

下表中的 `<语言>` 代表 `en` 和 `zh-cn`。改动文案时请同时检查两种语言。

| 想修改的内容 | 文件和字段 |
| --- | --- |
| 首页 | [hugo.yaml](hugo.yaml) 的 `params.groupName` 为站名，`params.headline` 存两行英文主标题。[中文配置](data/zh-cn/site.yaml) 的 `focus` 为“表界面动力学模拟”。英文版省略这个字段即可只显示主标题。[校园背景](assets/images/site/xiamen-coast-shore.png)与[水分子及氢键](assets/images/site/water-network.svg)是两个独立图层，换背景时请保持约 2.4∶1 的宽高比例及相近的岸线位置。 |
| 导航 | `data/<语言>/site.yaml` 控制菜单文字和新闻分类名，`sections/*.yaml` 的 `section.weight` 控制首页栏目顺序。导航链接及顺序在 [navbar.html](layouts/partials/navigators/navbar.html)。 |
| 资源 | [data/resources.yaml](data/resources.yaml) 中按外部资源的格式增删 `links`。留空写 `links: []`，资源页会显示邮件咨询。内部资源只能填写可公开的入口，权限由目标服务管理。 |
| 邮件与招募 | [data/profile.yaml](data/profile.yaml) 的 `email` 是收件地址。`data/<语言>/sections/join.yaml` 中 `subject` 和 `body` 分别是邮件主题与正文。保留 `body: \|-` 下的缩进。按钮会打开访客的邮件应用。招募详情改 [content/join/](content/join/)。 |

## 检查、提交与发布

1. 在预览里切换语言，打开新文章、封面、论文筛选及 DOI 链接。执行以下命令检查正式构建和改动。新文件先在 `git status` 中查看，暂存后才会出现在差异中。

   ```bash
   ./site build
   git status -sb
   git diff
   ```

2. VS Code「源代码管理」中，点击目标文件旁的 **+** 暂存，包括新图片及确认要删除的文件。检查「暂存的更改」，填写说明后提交。也可用命令行，下面示例只提交论文清单。

   ```bash
   git add -- data/publications.yaml
   git diff --cached
   git commit -m "更新论文清单"
   ```

3. 提交仅保存在服务器。先检查当前分支是否为 `main`，再查看所有待推送的提交。

   ```bash
   git fetch origin
   git status -sb
   git log --oneline origin/main..HEAD
   ```

4. 确认这些提交都可以公开后，执行 `git push origin main`。在 [Actions](https://github.com/jianjiang12/jianjiang12.github.io/actions) 查看构建和部署，成功后检查[中文首页](https://jianjiang12.github.io/zh-cn/)和[英文首页](https://jianjiang12.github.io/)。

### 恢复误改

- **暂存错文件**可在「源代码管理」点文件旁的 **−**，只取消暂存，保留编辑。
- **未提交的修改**可先用 `Ctrl+Z`。要找回误删的已跟踪文件，先检查差异并备份仍需保留的内容。确认后用 `git restore --source=HEAD --staged --worktree -- data/publications.yaml` 将示例文件恢复到上一次提交。该命令会覆盖指定文件的未提交改动。
- **已提交或已发布**时，工作区干净后用 `git log --oneline -10` 查找需要撤销的普通提交，用 `git revert 提交号` 生成一条反向提交。重新构建和预览，确认后再推送。

### 常见问题

| 现象 | 排查方法 |
| --- | --- |
| 保存后预览没更新 | 检查 `./site status` 和 `.preview/` 下的日志。需要重启时依次运行 `./site stop` 和 `./site start`。 |
| 构建报 YAML 错误 | 根据报错文件和行号检查前后几行。缩进用空格，冒号后留空格，带冒号或井号的标题加双引号。 |
| 正式站缺少文章或图片 | 检查两种语言的 `draft` 和 `date`、文件名大小写，以及新文件是否已提交和推送。 |
| 推送报权限错误或 `non-fast-forward` | 权限错误先确认登录的 GitHub 账号可写入目标仓库。若远端已有新提交，先用 `git fetch origin` 和 `git status -sb` 查看分支差异。仅落后且工作区干净时可用 `git pull --ff-only`。有分叉时先核对双方提交，避免强制推送。 |
