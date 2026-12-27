import './style.css';
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DETECTED, PICKED, TARGET_ONLY, type Language } from './languages';

const REPOSITORY = 'https://github.com/Ken-Kanike/Glance';
/** Always the newest release that passed its tests. */
const DOWNLOAD = `${REPOSITORY}/releases/latest/download/glance.apk`;
const file = (name: string): string => import.meta.env.BASE_URL + name;

interface Release {
  readonly version: string;
  readonly date: string;
  readonly size: string;
}

/** What GitHub knows about the newest release, or null as long as it has not answered. */
function useRelease(): Release | null {
  const [release, setRelease] = useState<Release | null>(null);
  useEffect(() => {
    fetch('https://api.github.com/repos/Ken-Kanike/Glance/releases/latest')
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error())))
      .then((found) => {
        const apk = found.assets.find((asset: { name: string }) => asset.name === 'glance.apk');
        if (apk === undefined) return;
        setRelease({
          version: found.tag_name.replace(/^v/, ''),
          date: new Date(found.published_at).toLocaleDateString('en', { dateStyle: 'medium' }),
          size: `${Math.round(apk.size / 1e6)} MB`,
        });
      })
      // The button works without these details.
      .catch(() => undefined);
  }, []);
  return release;
}

const SIGNS = [
  ['出口', 'Exit', 'green', 'zh'],
  ['Rutschgefahr', 'Wet floor', 'yellow', 'de'],
  ['Prohibido fumar', 'No smoking', 'white', 'es'],
  ['欢迎光临', 'Welcome', 'red', 'zh'],
  ['Plat du jour', 'Dish of the day', 'cream', 'fr'],
  ['Orario di apertura', 'Opening hours', 'blue', 'it'],
] as const;

/** A row of hanging signs that turn from the original to English, one after the other. */
function Signs() {
  return (
    <ul className="signs" aria-label="Signs in five languages, turning into English">
      {SIGNS.map(([original, english, colour, language], index) => (
        <li key={original} style={{ '--turn': index } as React.CSSProperties}>
          <span className={`sign ${colour}`}>
            <span lang={language}>{original}</span>
            <span>{english}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Download({ release }: { readonly release: Release | null }) {
  return (
    <div className="download">
      <a className="button" href={DOWNLOAD}>
        Download for Android
      </a>
      <p className="quiet">
        {release === null
          ? 'APK for Android 8 or newer. Free.'
          : `Version ${release.version}, ${release.date}, ${release.size}. Android 8 or newer. Free.`}
      </p>
    </div>
  );
}

const STEPS = [
  ['It finds the text', 'A small neural network on your phone looks for lines of text, several times a second.'],
  ['It reads and translates', 'A second one reads the letters. Common signs are translated from a list in the app, everything else by the offline translator.'],
  ['It paints over the sign', 'The translation takes the place and the colours of the original, and follows it when you move.'],
] as const;

function Languages({ title, about, list }: { title: string; about: string; list: readonly Language[] }) {
  return (
    <div className="language-group">
      <h3>{title}</h3>
      <p>{about}</p>
      <ul className="languages">
        {list.map(([code, own, english, target]) => (
          <li key={code} className={target ? undefined : 'from-only'}>
            <span lang={code} dir="auto">{own}</span>
            {own !== english && <small>{english}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}

const QUESTIONS = [
  ['Does it work without internet?', 'Yes, once a language is on the phone. Each one is about 30 MB. Everything for reading text is part of the app. On mobile data Glance asks before it downloads the translator.'],
  ['Is there a version for iPhone?', 'No, only for Android 8 and newer.'],
  ['Why does Android warn me?', 'It does that for every app that does not come from the Play Store. Each release lists its SHA-256 checksum, so you can check that your file is the original.'],
  ['What may the app do on my phone?', 'Use the camera, use the internet to download languages, and see whether you are on Wi-Fi or mobile data. It asks for nothing else, not even for your photos or your location.'],
  ['Can it explain what a text means?', 'Yes, if you want. Add your own key for Gemini or Groq in the settings, tap a text and choose Explain. Without a key this stays off.'],
] as const;

/** Photos in public/examples, made from the app. Their authors are named in the README. */
const EXAMPLES = [
  ['zh', 'Chinese', 'Notice at the Great Wall'],
  ['ja', 'Japanese', 'Sign at a railway station'],
  ['ko', 'Korean', 'Signpost to a temple'],
  ['es', 'Spanish', 'Park rules'],
  ['de', 'German', 'Sign at a biathlon centre'],
  ['it', 'Italian', 'Rules of a nature park'],
  ['ru', 'Russian', 'No swimming'],
  ['nl', 'Dutch', 'Plaque on a farm'],
] as const;

function Examples() {
  return (
    <section id="examples">
      <h2 className="title">Before and after</h2>
      <p className="quiet">
        Real photos, translated by the app in an emulator. Nothing was retouched, mistakes included.
      </p>
      <ul className="examples">
        {EXAMPLES.map(([code, language, what]) => (
          <li key={code}>
            <h3>{language}</h3>
            <div>
              <img src={file(`examples/${code}-before.webp`)} loading="lazy" alt={`${what}, original`} />
              <img src={file(`examples/${code}-after.webp`)} loading="lazy" alt={`${what}, translated into English`} />
            </div>
          </li>
        ))}
      </ul>
      <p className="quiet">
        Photos from Wikimedia Commons, cropped and translated.{' '}
        <a href={`${REPOSITORY}#photos`}>Authors and licences</a>
      </p>
    </section>
  );
}

function App() {
  const release = useRelease();
  return (
    <>
      <header>
        <a className="brand" href={file('')}>
          <img src={file('name.svg')} height="38" alt="Glance" />
        </a>
        <nav aria-label="Sections">
          <a href="#examples">Examples</a>
          <a href="#how">How it works</a>
          <a href="#languages">Languages</a>
          <a href="#install">Install</a>
          <a href="#questions">Questions</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <h1>Read the sign, not the dictionary.</h1>
            <p className="lead">
              Point your phone at text in another language. Glance puts the translation on the sign
              itself and keeps it there while you move.
            </p>
            <Download release={release} />
          </div>
          <div className="phone">
            <video
              src={file('demo.mp4')}
              poster={file('demo.jpg')}
              width="412"
              height="914"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Recording of Glance: photos of real signs in several languages turn into English, right on the sign"
            />
          </div>
        </section>
        <p className="caption quiet">Recorded in the app, on photos of real signs. The time for reading is cut out.</p>

        <Signs />

        <Examples />

        <section id="how">
          <h2 className="title">How it works</h2>
          <ol className="steps">
            {STEPS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="columns">
          <div>
            <h2>No shutter button</h2>
            <p>The picture stays live. Several readings vote on every word, so the text holds still.</p>
          </div>
          <div>
            <h2>55 languages in, 42 out</h2>
            <p>
              Glance works out the language itself, even with several alphabets in one picture. If it
              fails, as it often does with Arabic, you pick the language once.
            </p>
          </div>
          <div>
            <h2>Offline after the first time</h2>
            <p>Each language is one download of about 30 MB. After that Glance works on a plane.</p>
          </div>
        </section>

        <section id="languages">
          <h2 className="title">Read 55 languages in 42</h2>
          <Languages title="Chinese and Latin letters" about="Point the camera and Glance works out which one it is." list={DETECTED} />
          <Languages title="Alphabets of their own" about="Glance tries these by itself too. It reads them more surely when you choose the language." list={PICKED} />
          <Languages title="Only to translate into" about="Glance can write these, but cannot read them yet." list={TARGET_ONLY} />
          <p className="quiet">Languages with a dashed outline can be read, but not translated into.</p>
        </section>

        <section className="split" id="install">
          <div>
            <h2>Install it</h2>
            <ol>
              <li>Open this page on your phone and tap Download for Android.</li>
              <li>
                Open the file. Android asks once whether your browser may install apps. Allow it, then
                tap Install.
              </li>
              <li>Open Glance, tap Start camera and allow the camera.</li>
            </ol>
            <p className="quiet">
              Android warns about every app from outside the Play Store. Updates install over the old
              version and keep your settings.
            </p>
          </div>
          <div>
            <h2>What leaves your phone</h2>
            <p>
              Not the camera picture, and not the text. Reading and translating happen on the phone.
              There is no account and no server of ours.
            </p>
            <p>
              Translations are powered by{' '}
              <a href="https://cloud.google.com/translate">Google Translate</a>, through ML Kit, which
              is built into the app. ML Kit reports technical facts to Google, such as the languages
              used, but not what you translate. If you add your own AI key to have a text
              explained, that one text goes to the AI service you chose.
            </p>
          </div>
        </section>

        <section id="questions">
          <h2 className="title">Questions</h2>
          {QUESTIONS.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        <section className="limits">
          <h2>Before you rely on it</h2>
          <p>
            Glance is new. Handwriting, curved text and fancy lettering are often missed, and a machine
            translation can be wrong. Do not use it for medicine, allergies or safety.
          </p>
          <Download release={release} />
          <p className="quiet disclaimer">
            This service may contain translations powered by Google. Google disclaims all warranties
            related to the translations, express or implied, including any warranties of accuracy,
            reliability, and any implied warranties of merchantability, fitness for a particular
            purpose and noninfringement.
          </p>
        </section>
      </main>
      <footer>
        <div className="owner">
          <img src={file('name.svg')} height="30" alt="Glance" />
          <p>
            Made and owned by <strong>Junaid Shaikh</strong>, software and AI engineer in Mumbai.
          </p>
          <p className="quiet">© 2026 Junaid Shaikh. The website is open source under the MIT licence.</p>
        </div>
        <nav aria-label="Junaid Shaikh">
          <h2>Owner</h2>
          <a href="https://github.com/Ken-Kanike">GitHub: Ken-Kanike</a>
          <a href="https://junaidshaikh.vercel.app/">Portfolio</a>
          <a href="https://linkedin.com/in/junaid-shaikh-b52918271">LinkedIn</a>
        </nav>
        <nav aria-label="Glance">
          <h2>Glance</h2>
          <a href={`${REPOSITORY}/releases`}>All versions</a>
          <a href={`${REPOSITORY}/issues`}>Report a problem</a>
          <a href={REPOSITORY}>This website on GitHub</a>
        </nav>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
