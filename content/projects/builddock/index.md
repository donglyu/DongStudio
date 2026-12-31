---
name: "BuildDock"
slug: "builddock"
subtitle: "在 Mac 上管理 iOS 和 Android 测试包"
description: "集中查看本地 IPA、APK 和蒲公英上的版本，方便开发和测试人员核对构建、选择设备。"
platforms: ["macOS"]
category: "开发效率"
tags: ["安装工具", "测试", "IPA", "APK", "蒲公英"]
version: ""
status: "项目展示"
featured: true
visible: true
order: 2
symbol: "⇩"
color: "blue"
concept: "installer"
icon: "./images/icon.png"
cover: "./images/cover.webp"
screenshots: []
links:
  download: ""
  github: ""
  website: ""
  appStore: ""
---

## 回归测试时，怎么找到上次出错的包？

假设昨天的 iOS 测试包在登录时闪退，今天开发同事发来了修复包。你想在同一台 iPhone 上先复现问题，再验证修复。下载目录里有几个同名的 IPA，蒲公英上又多了一个新版本。该选哪两个包？

BuildDock 是为这类场景设计的 macOS 安装包管理工具。它的设计目标是让开发和测试人员在 Mac 上集中查看本地安装包和蒲公英版本，确认要测的构建和设备。

## 从选包到复测

上方的概念图展示了安装包、设备和历史记录三个入口。以这次登录问题为例，我希望它们能这样配合：

1. **找出两个构建。** 在安装包列表里区分 iOS 的 IPA 和 Android 的 APK，再对照缺陷记录里的构建号，找出出错的包和修复包。
2. **选定测试设备。** 在复现问题的那台 iPhone 上依次测试两个构建，保持登录账号和操作步骤一致。
3. **回查安装记录。** 对照设备和构建号，把两次登录的结果写回缺陷记录。下次有人追问测过哪个包，就有据可查。
