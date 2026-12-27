/** Code, own name, English name, and whether Glance also translates into it. */
export type Language = readonly [code: string, own: string, english: string, target: boolean];

/** Glance finds these out on its own. */
export const DETECTED: readonly Language[] = [
  ['af', 'Afrikaans', 'Afrikaans', true],
  ['sq', 'Shqip', 'Albanian', false],
  ['az', 'Azərbaycanca', 'Azerbaijani', false],
  ['eu', 'Euskara', 'Basque', false],
  ['ca', 'Català', 'Catalan', true],
  ['zh-Hans', '简体中文', 'Chinese (Simplified)', true],
  ['hr', 'Hrvatski', 'Croatian', true],
  ['cs', 'Čeština', 'Czech', true],
  ['da', 'Dansk', 'Danish', true],
  ['nl', 'Nederlands', 'Dutch', true],
  ['en', 'English', 'English', true],
  ['et', 'Eesti', 'Estonian', false],
  ['tl', 'Filipino', 'Filipino', false],
  ['fi', 'Suomi', 'Finnish', true],
  ['fr', 'Français', 'French', true],
  ['gl', 'Galego', 'Galician', true],
  ['de', 'Deutsch', 'German', true],
  ['hu', 'Magyar', 'Hungarian', true],
  ['is', 'Íslenska', 'Icelandic', false],
  ['id', 'Bahasa Indonesia', 'Indonesian', true],
  ['it', 'Italiano', 'Italian', true],
  ['lv', 'Latviešu', 'Latvian', false],
  ['lt', 'Lietuvių', 'Lithuanian', true],
  ['ms', 'Bahasa Melayu', 'Malay', false],
  ['no', 'Norsk', 'Norwegian', true],
  ['pl', 'Polski', 'Polish', true],
  ['pt', 'Português', 'Portuguese', true],
  ['ro', 'Română', 'Romanian', true],
  ['sk', 'Slovenčina', 'Slovak', true],
  ['sl', 'Slovenščina', 'Slovenian', true],
  ['es', 'Español', 'Spanish', true],
  ['sv', 'Svenska', 'Swedish', true],
  ['tr', 'Türkçe', 'Turkish', true],
  ['vi', 'Tiếng Việt', 'Vietnamese', true],
];

/** These have to be picked, and need a small reading model of their own. */
export const PICKED: readonly Language[] = [
  ['ar', 'العربية', 'Arabic', true],
  ['be', 'Беларуская', 'Belarusian', false],
  ['bg', 'Български', 'Bulgarian', true],
  ['zh-Hant', '繁體中文', 'Chinese (Traditional)', true],
  ['el', 'Ελληνικά', 'Greek', true],
  ['hi', 'हिन्दी', 'Hindi', true],
  ['ja', '日本語', 'Japanese', true],
  ['kk', 'Қазақша', 'Kazakh', false],
  ['ko', '한국어', 'Korean', true],
  ['mk', 'Македонски', 'Macedonian', false],
  ['mr', 'मराठी', 'Marathi', true],
  ['mn', 'Монгол', 'Mongolian', false],
  ['ne', 'नेपाली', 'Nepali', false],
  ['fa', 'فارسی', 'Persian', false],
  ['ru', 'Русский', 'Russian', true],
  ['sr', 'Српски', 'Serbian', false],
  ['ta', 'தமிழ்', 'Tamil', true],
  ['te', 'తెలుగు', 'Telugu', true],
  ['th', 'ไทย', 'Thai', true],
  ['uk', 'Українська', 'Ukrainian', true],
  ['ur', 'اردو', 'Urdu', false],
];

/** Glance cannot read these yet. */
export const TARGET_ONLY: readonly Language[] = [
  ['bn', 'বাংলা', 'Bengali', true],
  ['he', 'עברית', 'Hebrew', true],
  ['kn', 'ಕನ್ನಡ', 'Kannada', true],
];
