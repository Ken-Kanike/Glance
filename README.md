# Glance

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo-on-dark.svg">
  <img src="public/logo-on-light.svg" height="72" alt="Glance logo: a camera iris in the shape of a G">
</picture>

**[Download Glance for Android](https://ken-kanike.github.io/Glance/)**

Point your phone at text in another language and read it in yours. The translation appears on the sign itself and stays there while you move.

![Photos of real signs in Glance, switching from the original to English](public/live.gif)

*The app in an Android emulator, on photos of real signs, switching from the original to English. The time for reading is cut out.*

## Before and after

Real photos from Wikimedia Commons, translated by Glance into English in an emulator. Nothing was retouched, mistakes included. They were picked because the text is easy to see, so expect worse results on difficult pictures.

<!-- examples -->
| Language | Before | After, in Glance |
|---|---|---|
| **Chinese**<br>Notice at the Great Wall | <img src="public/examples/zh-before.webp" width="330" alt="Chinese: Notice at the Great Wall, original"> | <img src="public/examples/zh-after.webp" width="330" alt="Chinese: Notice at the Great Wall, with English translations in place"> |
| **Japanese**<br>Sign at a railway station | <img src="public/examples/ja-before.webp" width="330" alt="Japanese: Sign at a railway station, original"> | <img src="public/examples/ja-after.webp" width="330" alt="Japanese: Sign at a railway station, with English translations in place"> |
| **Korean**<br>Signpost to a temple | <img src="public/examples/ko-before.webp" width="330" alt="Korean: Signpost to a temple, original"> | <img src="public/examples/ko-after.webp" width="330" alt="Korean: Signpost to a temple, with English translations in place"> |
| **Spanish**<br>Park rules | <img src="public/examples/es-before.webp" width="330" alt="Spanish: Park rules, original"> | <img src="public/examples/es-after.webp" width="330" alt="Spanish: Park rules, with English translations in place"> |
| **German**<br>Sign at a biathlon centre | <img src="public/examples/de-before.webp" width="330" alt="German: Sign at a biathlon centre, original"> | <img src="public/examples/de-after.webp" width="330" alt="German: Sign at a biathlon centre, with English translations in place"> |
| **French**<br>Board at a war cemetery | <img src="public/examples/fr-before.webp" width="330" alt="French: Board at a war cemetery, original"> | <img src="public/examples/fr-after.webp" width="330" alt="French: Board at a war cemetery, with English translations in place"> |
| **Italian**<br>Rules of a nature park | <img src="public/examples/it-before.webp" width="330" alt="Italian: Rules of a nature park, original"> | <img src="public/examples/it-after.webp" width="330" alt="Italian: Rules of a nature park, with English translations in place"> |
| **Russian**<br>No swimming | <img src="public/examples/ru-before.webp" width="330" alt="Russian: No swimming, original"> | <img src="public/examples/ru-after.webp" width="330" alt="Russian: No swimming, with English translations in place"> |
| **Portuguese**<br>Warning at a pool | <img src="public/examples/pt-before.webp" width="330" alt="Portuguese: Warning at a pool, original"> | <img src="public/examples/pt-after.webp" width="330" alt="Portuguese: Warning at a pool, with English translations in place"> |
| **Dutch**<br>Plaque on a farm | <img src="public/examples/nl-before.webp" width="330" alt="Dutch: Plaque on a farm, original"> | <img src="public/examples/nl-after.webp" width="330" alt="Dutch: Plaque on a farm, with English translations in place"> |
| **Hindi**<br>Sign at a railing, first word missed | <img src="public/examples/hi-before.webp" width="330" alt="Hindi: Sign at a railing, first word missed, original"> | <img src="public/examples/hi-after.webp" width="330" alt="Hindi: Sign at a railing, first word missed, with English translations in place"> |
<!-- /examples -->

Authors and licences are under [Photos](#photos).

## What it does

- Translates the live picture. There is no shutter button. You can freeze the picture and zoom into it with two fingers.
- Reads 55 languages and translates into 42.
- Finds out the language on its own, several alphabets in one picture included. If it fails, pick the language by hand.
- Works offline once a language is on the phone, about 30 MB each. Everything for reading text is part of the app, so the app itself is about 94 MB.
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

- Version 1.1 was tried in Android emulators, with a pretended camera and on photos. It has not been measured on many real phones, and slow phones may take a while to read.
- In dense or curved print some lines stay in the original, and long translations can touch the next line.
- Arabic is often not recognised on its own. Choose it under "From".
- Names, dishes and very short texts are often translated badly.
- Decorative lettering can stay untranslated: a Russian memorial plaque in ornate letters was not read at all.
- Handwriting, strongly curved text and decorative fonts are often missed.
- Vietnamese tone marks and some Telugu letters are often read wrong. Hebrew, Bengali and Kannada can be translated into, but not read.
- Translations come from a machine. Do not rely on them for medicine, allergies or safety.

Something wrong? [Report it](https://github.com/Ken-Kanike/Glance/issues) with your phone model and the version from Settings, About Glance.

## About this repository

It holds the website and the finished app. The source code of the app is not public. The licence in this repository covers the website only, without the photos below.

- `src`, `public`: the website, built with React and Vite. A change on `main` goes online by itself.
- `.github/workflows/release.yml`: installs every new version in an Android emulator, opens it and checks that it translates. Only then does it become the latest release and appear on the website.

## Photos

The photos above and in the recording come from Wikimedia Commons. They were cropped, scaled and, in the second column, covered with translations. The changed pictures are under the same licence as their originals.

<!-- credits -->
| Language | Photo | Author | Licence |
|---|---|---|---|
| Chinese | [Information boards at Jinshanling section of Great Wall](https://commons.wikimedia.org/wiki/File:Information_boards_at_Jinshanling_section_of_Great_Wall.jpg) | Renek78 | CC0 |
| Japanese | [Announcement at Shin Yokaichi station 20201014](https://commons.wikimedia.org/wiki/File:Announcement_at_Shin_Yokaichi_station_20201014.jpg) | Hahifuheho | CC0 |
| Korean | [충주 대원사 안내판](https://commons.wikimedia.org/wiki/File:%EC%B6%A9%EC%A3%BC_%EB%8C%80%EC%9B%90%EC%82%AC_%EC%95%88%EB%82%B4%ED%8C%90.jpg) | 박재인2 | CC BY-SA 4.0 |
| Spanish | [Panel informativo Concejalía de Parques y Jardines en la Plaza de las Cigarreras](https://commons.wikimedia.org/wiki/File:Panel_informativo_Concejal%C3%ADa_de_Parques_y_Jardines_en_la_Plaza_de_las_Cigarreras.jpg) | Laborinquen | CC0 |
| German | [Hinweisschild am Biathlon-Leistungszentrum](https://commons.wikimedia.org/wiki/File:Hinweisschild_am_Biathlon-Leistungszentrum.jpg) | Carl von Einem (Einemnet) | CC BY-SA 4.0 |
| French | [@Potyze - panneau historique detaille (texte FR NL EN) Saint-Charles de Potyze, plus gra - 55466756187 (55466756187)](https://commons.wikimedia.org/wiki/File:@Potyze_-_panneau_historique_detaille_%28texte_FR_NL_EN%29_Saint-Charles_de_Potyze,_plus_gra_-_55466756187_%2855466756187%29.jpg) | J. Nic. K. Y. | CC BY 4.0 |
| Italian | [Pannello informativo Monte Ortobene](https://commons.wikimedia.org/wiki/File:Pannello_informativo_Monte_Ortobene.jpg) | Air fans | CC0 |
| Russian | [Lake Kezanoiam swimming is prohibited](https://commons.wikimedia.org/wiki/File:Lake_Kezanoiam_swimming_is_prohibited.jpg) | Sergey Korneev | CC BY-SA 4.0 |
| Portuguese | [Placa de aviso para não nadar no espelho d'água](https://commons.wikimedia.org/wiki/File:Placa_de_aviso_para_n%C3%A3o_nadar_no_espelho_d%27%C3%A1gua.jpg) | Tetizeraz | CC0 |
| Dutch | [ANWB Informatiebord Deurne Kouwenhoekseweg 9](https://commons.wikimedia.org/wiki/File:ANWB_Informatiebord_Deurne_Kouwenhoekseweg_9.jpg) | Pieter Deurne | CC0 |
| Hindi | [Bilingual board in Hindi and English](https://commons.wikimedia.org/wiki/File:Bilingual_board_in_Hindi_and_English.JPG) | AT | CC BY-SA 3.0 |
<!-- /credits -->

## Owner

Made by **Junaid Shaikh**: [GitHub](https://github.com/Ken-Kanike), [portfolio](https://junaidshaikh.vercel.app/), [LinkedIn](https://linkedin.com/in/junaid-shaikh-b52918271).
