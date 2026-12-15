# Model Highlight · 模型高亮

[English](README.md) · [测试说明](docs/testing.md)

刚用 GPT 处理完复杂问题，接下来只想改个邮件标题？在 DeepSeek Harness 里，发送前看一眼模型按钮就能知道这条消息准备交给谁。

![浅绿色按钮显示当前为 GPT，渠道为 ChatGPT 订阅](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/alert-zh.png)

点开模型菜单，选择「切回日常」。这里的示例把经 OpenRouter 调用的 DeepSeek Flash 设为了日常模型。

![模型菜单列出切回后的模型和渠道](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/return-zh.png)

切回后，按钮恢复普通底色，输入框里写好的内容原样保留。

![DeepSeek Flash 已选中，示例邮件草稿还在](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/daily-zh.png)

## 安装

在平时运行 DSH Web 服务的电脑上执行以下命令。

```sh
dsh plugin --profile web add dsh-model-highlight@0.1.0
```

也可以[下载安装包](https://github.com/zeusxx/dsh-model-highlight/releases/download/v0.1.0/dsh-model-highlight-0.1.0.tgz)并保留在固定位置，在 DSH 的「插件 → 添加插件」里填写它的完整路径。

重启 DSH 后刷新页面。已在 Windows 的 DSH Web 0.2.2-rc.5 和 0.3.0-rc.1 验证。Mac 桌面版尚未实机验证。

## 第一次使用

1. 在 DSH 选好平时用的渠道、模型和推理档位。
2. 点模型按钮，选择「模型高亮 → 设当前模型和档位为日常」。
3. 下次切换模型或渠道，按钮就会变色。仅调整推理档位时，按钮保持原样。

初始设置是 DeepSeek 账号下的 Flash Max。若未配置这个渠道，菜单会显示「日常模型不可用」。按上面的步骤指定自己的日常选择即可。插件只在你点「切回日常」时调用 DSH 的模型切换功能，DSH 可能会同时更新默认选择。

## 调整提醒

- **例外高亮**为默认模式。厂商图标常显，偏离日常选择时显示品牌色和渠道。窄屏可点开菜单查看详情。
- **仅加图标**保留原有按钮底色。
- **加强提醒**会同时给输入框描边。

![深色下的 Claude 高亮](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/dark-zh.png)

![窄屏设置菜单](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/settings-zh.png)

图标表示模型厂商，渠道表示你通过哪项服务使用它。比如同一个 GPT 经订阅和 OpenRouter 调用时图标相同，渠道不同。品牌色只表示当前选择与日常设置有差异，费用以实际服务为准。

## 隐私与兼容性

插件只使用 DSH 已加载的模型清单。图标随插件安装，无需轮询、下载图标或调用模型。日常选择和提醒方式保存在本浏览器或桌面应用的本地存储中。换设备后可重新设置。插件不读取草稿或聊天正文。

支持 11 家厂商，无法识别时显示中性图标。若已安装其他替换模型标签的插件，可先停用其中一个，避免重复显示。

[MIT 许可证](LICENSE) · [第三方图标来源及许可](THIRD-PARTY-NOTICES.md)
