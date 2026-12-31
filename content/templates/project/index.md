---
# 将整个 project 文件夹复制到 content/projects/ 下，改名为 my-tool 或其他作品标识，再填写下方字段。
# 保留首尾的三条短横线。文字用引号包住，开关和排序数字不用引号。

# 作品名称，显示在卡片和详情页。
name: "我的工具"
# 网址标识，必须与目录名完全一致。只用小写英文字母、数字，单词之间用连字符。
slug: "my-tool"
# 副标题，用一句短语说清作品能帮用户做什么。
subtitle: "一句话介绍作品的用途"
# 卡片摘要，说明适合谁、解决什么问题。访客可以搜索这段文字。
description: "在这里写一两句简短介绍。"

# 支持的平台，至少填写一个。多个平台写成 ["macOS", "iOS", "Web"]。
platforms: ["macOS"]
# 作品分类，会显示为筛选项。尽量复用已有分类。
category: "开发效率"
# 搜索标签，按需增减。填写“开源”可加入开源筛选，没有标签时填 []。
tags: []

# 版本号，保留引号，例如 "1.2.0"。尚未发布时留空。
version: ""
# 当前状态，例如“开发中”“已发布”“停止维护”。
status: "开发中"
# 是否在首页精选区展示。true 为精选，false 为普通作品。
featured: false
# 是否在站点展示。草稿设为 false，填写完毕后改成 true。
visible: false
# 推荐排序，数字越小越靠前。相同数字按 slug 排序。
order: 100

# 备用图标，未提供 icon 时显示。可改为一个字符，留空时使用作品名称首字。
symbol: ""
# 备用图标和封面的配色，可选 violet、blue、mint、peach、sand、sky。
color: "violet"
# 概念封面，可选 terminal、installer、storage、audio、cards、cursor。留空显示作品名。
concept: ""
# 作品图标。把图片放进同目录的 images 文件夹，填写 "./images/icon.png"。
icon: ""
# 真实封面，优先于概念封面。可填 "./images/cover.webp" 或完整的 HTTPS 图片地址。
cover: ""
# 详情页截图，按填写顺序展示。例如 ["./images/01.webp", "./images/02.webp"]。
screenshots: []

# 获取作品的渠道。下方各项保留两个空格的缩进，填写完整 HTTPS 地址，留空会隐藏对应按钮。
links:
  # 安装包下载地址，建议从 GitHub Releases 复制 DMG、APK 或 ZIP 附件的直链。
  download: ""
  # GitHub 源码仓库地址。填入后，作品会出现在“开源”筛选中。
  github: ""
  # 作品官网或在线体验地址。
  website: ""
  # App Store 里的应用详情页地址。
  appStore: ""
---

## 关于作品

<!-- 用一个具体场景介绍作品。这里的正文显示在详情页，卡片摘要由上面的 description 单独控制。 -->

我在做……时，经常遇到……。这个工具可以帮我……。

## 主要功能

<!-- 每一项写清用户能完成什么操作，按需增删。 -->

- ……
- ……

<!-- 同目录的 guide.md 用来写使用指南，changelog.md 用来写更新日志。只保留注释时，对应栏目会自动隐藏。 -->
