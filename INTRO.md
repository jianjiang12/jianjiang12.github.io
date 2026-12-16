# Jiang Group · 厦门大学

首页以 **Molecular Dynamics at Surfaces & Interfaces** 为题，介绍表界面动力学模拟。网站基于 Hugo 和 [Toha](https://github.com/hugo-toha/toha)，沿用[旧站](https://github.com/JJiang-Amoy/jjiang-amoy.github.io)的英文首页和中文入口。江健教授的履历、联系方式和初始论文列表参照[学院教师主页](https://chem.xmu.edu.cn/info/1421/123635.htm)。

**[网站维护手册](MAINTENANCE.md)** 提供了[增删成员与替换头像](MAINTENANCE.md#成员与头像)、[编写研究文章和新闻](MAINTENANCE.md#添加研究文章或新闻)、[维护论文与代表作](MAINTENANCE.md#维护论文清单)、[预览和发布](MAINTENANCE.md#检查提交与发布)的操作步骤。

启动预览后可打开[网页版手册](http://127.0.0.1:1313/zh-cn/maintenance/)，点击「复制代码」使用模板。网页版手册只在开发预览提供。

## 在服务器上修改

用 VS Code Remote - SSH 登录后，直接打开含有本文件和 `hugo.yaml` 的仓库目录。终端在此目录执行下列命令。

```bash
./site start
./site status
```

已设置 SSH 自动转发时，直接在本地浏览器打开 [英文首页](http://127.0.0.1:1313/) 或 [中文首页](http://127.0.0.1:1313/zh-cn/)。旧的 `/cn/` 入口会跳转至中文首页。未设置时，可用 VS Code 的「端口」面板转发远端 TCP 端口 `1313`。如果 VS Code 分配了其他本地端口，请使用面板显示的地址。

也可以从自己的电脑运行以下命令，把 `my-server` 换成平时登录同一台服务器使用的 SSH 别名或 `用户名@主机`，浏览时保持连接。

```bash
ssh -N -L 127.0.0.1:1313:127.0.0.1:1313 my-server
```

保存源文件后 Hugo 会自动重建预览。服务只监听服务器的回环地址。后台预览进程可用 `./site stop` 停止，机器重启后用 `./site start` 恢复。前台调试可先停止后台预览，再用 `./site serve`，按 Ctrl+C 退出。日志位于 `.preview/`。

## 常用文件

| 要修改的内容 | 文件 |
| --- | --- |
| 邮箱、ORCID、GitHub 账号、教师主页照片 | [data/profile.yaml](data/profile.yaml) |
| 站内教师主页正文和研究生指导信息 | [中文](content/profile/index.zh-cn.md) · [英文](content/profile/index.md) |
| 论文、作者、年份、标签与代表作 | [data/publications.yaml](data/publications.yaml) |
| 论文标签的中英文显示名 | [中文](data/zh-cn/sections/publications.yaml) · [英文](data/en/sections/publications.yaml) |
| 姓名、单位、职称、地址 | [中文](data/zh-cn/author.yaml) · [英文](data/en/author.yaml) |
| 个人简介与履历 | [中文](data/zh-cn/sections/about.yaml) · [英文](data/en/sections/about.yaml) |
| 研究方向与新闻 | [中英文文章](content/posts/) · [配图](assets/images/posts/) |
| 成员分组、姓名、邮箱与简介 | [正式名单](data/members.yaml) · [头像](assets/images/members/) · [填写示例](MAINTENANCE.md#新成员加入) |
| 外部资源、内部资源与 FTP | [data/resources.yaml](data/resources.yaml) |
| 招募详情与邮件模板 | [加入我们](content/join/) · [中文邮件](data/zh-cn/sections/join.yaml) · [英文邮件](data/en/sections/join.yaml) |
| 导航标志文字与两种语言共用的英文主标题 | [hugo.yaml](hugo.yaml) 中的 `params.groupName` 和 `params.headline` |
| 首页副标题、导航名称、新闻分类和站点简介 | [中文](data/zh-cn/site.yaml) · [英文](data/en/site.yaml) |
| 首页背景 | 默认按访客当地时间在 07:00 和 19:00 切换昼夜。可手动选择浅色、深色或跟随系统。[昼夜预览与原版](http://127.0.0.1:1313/zh-cn/palettes/) · [调整时段和背景](MAINTENANCE.md#首页导航资源与邮件) · [水分子与氢键](assets/images/site/water-network.svg) · [图片来源与生成提示词](ASSETS.md) |
| 栏目模板与样式 | [layouts/partials/sections/](layouts/partials/sections/) · [assets/styles/override.scss](assets/styles/override.scss) |
| 正式网址、主题与语言 | [hugo.yaml](hugo.yaml) |

### 新增研究或新闻

在 `content/posts/` 下复制一个[研究方向](content/posts/surface-and-interface-dynamics/)或一条[新闻](content/posts/angstrom-scale-confinement-review/)，给新目录起一个不重复的英文短名。分别编辑 `index.md` 和 `index.zh-cn.md`，两份文件对应同一篇文章。开头的 `title` 和 `summary` 用于卡片，`art` 填 `assets/images/posts/` 下的图片名，省略扩展名。

- 研究用 `channel: research` 和 `category: research`，按 `weight` 从小到大排列。[纳米限域水](content/posts/confined-water-and-ice/)设有 `spotlight: true`，作为特色专题排在四个主要方向之后。
- 新闻用 `channel: news`，按 `date` 倒序排列。论文发表用 `category: papers`，团队动态用 `category: updates`。首页展示最近三篇新闻。

### 论文与代表作

论文取自[江健的 ORCID 公开记录](https://orcid.org/0000-0002-0579-5194)，经 DOI 和作者信息核对后保存在站内。网站构建和浏览均无需连接 ORCID。在服务器上运行 `./site orcid` 可以列出尚未关联的公开记录，核实后按[维护手册](MAINTENANCE.md#维护论文清单)更新。

在 `data/publications.yaml` 中复制一条现有记录。按发表顺序填写作者，`year` 用卷期年份，`date` 用首次在线发表日期，`doi` 只写标识符。可选的 `repository` 填本人 GitHub 仓库名，也可用 `codeUrl` 填完整的代码或数据链接。

将代表作标为 `featured: true`，首页自动显示其中最近的五篇。[论文页](http://127.0.0.1:1313/zh-cn/publications/)展示已录入的全部论文。每篇的 `tags` 可以填多个标签，例如 `[water, phase]`。新增标签时，在两种语言的 `sections/publications.yaml` 的 `tags` 下补充显示名。选中多个标签会筛出同时具有这些标签的论文。可复制筛选后的地址分享结果。

### 成员与资源

在 `data/members.yaml` 中，按分组在 `people` 列表中添加成员。先填写中英文姓名，再按需补充头像文件名、邮箱和中英文简介。未提供照片时使用通用头像。成员只在独立页面列出，预览和正式构建共用同一份名单。

内部资源与 FTP 暂留 `links: []` 时，自动提供邮件咨询。启用时请更新中英文说明，并参照外部资源格式填写可公开的登录入口。网站为公开静态页面，访问权限交给目标服务管理。不要将密码、私钥或其他访问凭据写入仓库。招募页的邮件按钮会打开访客的默认邮件应用，访客可编辑后发送。

## 保存和发布

本仓库的 `main` 跟踪 [jianjiang12/jianjiang12.github.io](https://github.com/jianjiang12/jianjiang12.github.io) 的 `origin/main`。在修改前，工作区干净时可运行 `git pull --ff-only`。完成修改后先构建并检查差异。下面示例只提交论文列表。

```bash
./site build
git status -sb
git diff
git add data/publications.yaml
git diff --cached
git commit -m "更新代表论文"
```

也可使用 VS Code 的「源代码管理」选择更改、暂存并提交。构建生成的 `public/`、缓存和依赖已排除，直接编辑它们的改动会在重建时丢失。

确认要更新 GitHub 时执行 `git push origin main`。首次推送需通过具备该仓库写入权限的 GitHub 账号认证。HTTPS 可用 VS Code 的 GitHub 登录提示。已有可用 GitHub SSH 密钥时，也可按需将远程地址切换为 SSH。

```bash
git remote set-url origin git@github.com:jianjiang12/jianjiang12.github.io.git
```

[GitHub Pages](https://github.com/jianjiang12/jianjiang12.github.io/settings/pages) 已使用 **GitHub Actions** 作为发布源。推送到 `main` 会触发 [pages.yml](.github/workflows/pages.yml)，可在[仓库 Actions](https://github.com/jianjiang12/jianjiang12.github.io/actions) 查看进度。部署成功后打开[中文首页](https://jianjiang12.github.io/zh-cn/)或[英文首页](https://jianjiang12.github.io/)。拉取请求只运行构建。也可在 Actions 页面手动运行 main 分支的工作流。

## 其他机器上重建

版本见 [mise.toml](mise.toml)。仓库不包含二进制工具或 npm 依赖。已经安装 Hugo Extended 0.163.3、Go 1.27.5、Node.js 20.20.2 和 npm 的 Linux 机器可以运行 `./site install`，再运行 `./site build` 或 `./site serve`。使用 mise 时运行 `mise install`、`mise run server`。首次安装需要联网，当前服务器的工具和缓存位于仓库旁的 `../.tools/`。
