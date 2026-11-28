# 菲菲开口说 · iPad 版

这是独立的 iPadOS 16+ 应用。SwiftUI 承载共享游戏界面，构建时把全部关卡、图画和音频放进 App。启动不需要运行网页服务器；支持 iPad 横竖屏。进度在应用中独立保存，网页浏览器里的存档不会自动迁移。

首次跟读时，应用向 iPad 申请麦克风和语音识别权限。录音通过原生音频框架完成，停顿约 0.85 秒自动收音，最多录 8 秒。具备设备端识别时优先使用；可用性取决于 iPad、系统语言资源和授权状态。检查开启且设备不支持本地识别时，Apple 可能联网识别。检查不可用时仍可回放录音或由家长陪练。

自动收音后，检测到开口就先给 1 星，可以立即回放或进入下一词。读词识别在后台最多再跑 2 秒：识别清楚升到 3 星，接近升到 2 星。没有录到声音也可进入下一词。

## 安装到连接的 iPad

1. 在 Mac 安装完整的 [Xcode](https://apps.apple.com/app/xcode/id497799835)，完成首次启动设置。在 **Xcode → Settings → Accounts** 添加 Apple 账户。
2. 通过 USB 连接并解锁 iPad，在设备上选择「信任此电脑」。Xcode 要求开启开发者模式时，按 iPad 上的提示操作。
3. 用 Xcode 打开 `ios/SoundIsland.xcodeproj`，在 **SoundIsland → Signing & Capabilities** 选择自己的 Team。选中连接的 iPad，按 **⌘R** 签名、安装并启动。「菲菲开口说」会出现在主屏幕上。
4. 个人团队首次安装若提示开发者未受信任，在 iPad **设置 → 通用 → VPN 与设备管理 → 开发者 App** 中信任签名账户，再打开应用。Apple 的免费个人团队签名通常有效 7 天，到期需要重新签名安装。

完成账户和设备设置后，也可在项目根目录运行：

```sh
/usr/bin/python3 ios/scripts/install-ipad.py --team YOURTEAMID
```

也可以创建本机文件 `ios/Signing.local.xcconfig`，写入 `DEVELOPMENT_TEAM = YOURTEAMID`。该文件不进入 Git，Xcode 和安装脚本都会读取它。已配置团队时可以省略 `--team`；有多台设备时可以加 `--device` 指定。安装脚本不需要 Node。

资源打包保持 Xcode 的脚本沙箱开启，输出清单位于 `ios/scripts/GameOutput.xcfilelist`。新增图片或音频后，命令行安装脚本会自动刷新清单；直接从 Xcode 构建前，可在项目根目录运行：

```sh
/usr/bin/python3 ios/scripts/prepare-game.py --write-output-list ios/scripts/GameOutput.xcfilelist
```
