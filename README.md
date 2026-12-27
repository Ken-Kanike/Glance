# Glance

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo-on-dark.svg">
  <img src="public/logo-on-light.svg" height="72" alt="Glance logo: a camera iris in the shape of a G">
</picture>

**[Download Glance for Android](https://ken-kanike.github.io/Glance/)**

Point your phone at text in another language and read it in yours. The translation appears on the sign itself and stays there while you move.

![Glance moving over a French menu and signs in Chinese, German and Spanish, all turning into English in place](public/live.gif)

*Recorded in the app, on the drawn sample wall it comes with.*

## What it does

- Translates the live picture. There is no shutter button.
- Reads 55 languages and translates into 42.
- Recognises Chinese and languages in Latin letters on its own. For others you pick the language.
- Works offline once a language is on the phone, about 30 MB each.
- Free, without an account and without advertising.

## Install

You need Android 8 or newer.

1. Download `glance.apk` from [the website](https://ken-kanike.github.io/Glance/) or from the [latest release](https://github.com/Ken-Kanike/Glance/releases/latest).
2. Open the file and allow your browser to install apps when Android asks.
3. Open Glance, tap "Start camera" and allow the camera.

To update, download the new version and install it over the old one. Your settings stay.

Every release lists the SHA-256 checksum of its file. The app is signed with a certificate whose SHA-256 fingerprint is

```
11:E0:CF:93:48:80:B5:DD:71:E7:6C:11:FA:B8:4E:27:FD:8C:7B:E1:E7:E1:24:A4:2C:A0:C2:F5:A2:52:13:FF
```

## Privacy

- The camera picture and the text stay on your phone. There is no server of ours.
- Translations are made on the phone and powered by [Google Translate](https://cloud.google.com/translate), through ML Kit. ML Kit reports technical facts to Google, such as which languages are used and what kind of phone it is, but not what you translate.
- If you enter your own Gemini or Groq key to have a text explained, that text is sent to the service you chose.
- Permissions: camera, internet for downloading languages, and network state to ask before using mobile data.

## Known limits

- Handwriting, strongly curved text and decorative fonts are often missed.
- Vietnamese tone marks and some Telugu letters are often read wrong. Hebrew, Bengali and Kannada can be translated into, but not read.
- Translations come from a machine. Do not rely on them for medicine, allergies or safety.

Something wrong? [Report it](https://github.com/Ken-Kanike/Glance/issues) with your phone model and the version from Settings, About Glance.

## About this repository

It holds the website and the finished app. The source code of the app is not public. The licence in this repository covers the website only.

- `src`, `public`: the website, built with React and Vite. A change on `main` goes online by itself.
- `.github/workflows/release.yml`: installs every new version in an Android emulator, opens it and checks that it translates. Only then does it become the latest release and appear on the website.

## Owner

Made by **Junaid Shaikh**: [GitHub](https://github.com/Ken-Kanike), [portfolio](https://junaidshaikh.vercel.app/), [LinkedIn](https://linkedin.com/in/junaid-shaikh-b52918271).
