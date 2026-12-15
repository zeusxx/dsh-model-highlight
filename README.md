# Model Highlight for DeepSeek Harness

[简体中文](README.zh-CN.md) · [Testing](docs/testing.md)

You just finished a complex task with GPT. Now you only want to shorten an email subject line. Before you send, the model button shows which model and provider will handle it.

![GPT selected through a ChatGPT plan](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/alert-en.png)

Open the model menu and choose **Back to daily**. In this example, the saved choice is DeepSeek Flash through OpenRouter.

![The menu identifies both the saved model and its provider](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/return-en.png)

The tint clears when you switch back. Your draft stays in place.

![DeepSeek Flash selected with the draft intact](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/daily-en.png)

## Install

Run this command on the computer hosting your DSH Web profile.

```sh
dsh plugin --profile web add dsh-model-highlight@0.1.0
```

You can also [download the archive](https://github.com/zeusxx/dsh-model-highlight/releases/download/v0.1.0/dsh-model-highlight-0.1.0.tgz), keep it in a stable location and enter its full path in the DSH plugin manager.

Restart DSH and refresh the page. Tested on Windows with DSH Web 0.2.2-rc.5 and 0.3.0-rc.1. The Mac desktop app has yet to be tested.

## Pick your daily model

1. Select your usual provider, model and reasoning effort in DSH.
2. Open the model menu and choose **Model highlight → Use current model and effort as daily**.
3. Switch models or providers to see the tint. A change in reasoning effort alone keeps the button quiet.

The initial choice is DeepSeek Flash with Max effort through a DeepSeek account. If that route is missing, the menu shows **Daily model unavailable** until you choose your own. Only clicking **Back to daily** asks DSH to switch. DSH may also update the default selection.

## Choose a reminder

- **Highlight changes** is the default. The logo stays visible. Switching away from your daily choice adds a brand tint and the provider. On narrow screens, open the menu for details.
- **Icons only** keeps the original button background.
- **Strong highlight** also outlines the composer.

![Claude highlighted in dark mode](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/dark-en.png)

![Settings on a narrow screen](https://raw.githubusercontent.com/zeusxx/dsh-model-highlight/main/docs/images/settings-en.png)

The logo identifies the model family. The provider tells you how you are accessing it. For example, GPT through a subscription and GPT through OpenRouter share a logo. A tint means the selection differs from your daily choice. Check your provider for pricing.

## Privacy and compatibility

The plugin uses the model catalog already loaded by DSH. The icons are bundled. It does not poll, fetch icons, call a model or read drafts and messages. Your preferences stay in the current browser or app. Set them again on another device.

Eleven model families have distinct logos. Other models get a neutral icon. If another plugin replaces the model label, enable only one label renderer at a time.

[MIT license](LICENSE) · [Third-party icons](THIRD-PARTY-NOTICES.md)
