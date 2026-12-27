import './style.css';
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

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

function App() {
  const release = useRelease();
  return (
    <>
      <header>
        <a className="brand" href={file('')}>
          <img src={file('icon.svg')} width="40" height="40" alt="" />
          Glance
        </a>
        <a href={`${REPOSITORY}/releases`}>All versions</a>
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
              aria-label="Recording of Glance: a French menu and signs in Chinese, German and Spanish turn into English while the camera moves past them"
            />
          </div>
        </section>
        <p className="caption quiet">Recorded in the app, on the drawn sample wall it comes with.</p>

        <Signs />

        <section className="columns">
          <div>
            <h2>No shutter button</h2>
            <p>The picture stays live. Several readings vote on every word, so the text holds still.</p>
          </div>
          <div>
            <h2>55 languages in, 42 out</h2>
            <p>
              Chinese and languages in Latin letters are recognised on their own. For others, such as
              Hindi, Arabic or Japanese, you pick the language once.
            </p>
          </div>
          <div>
            <h2>Offline after the first time</h2>
            <p>Each language is one download of about 30 MB. After that Glance works on a plane.</p>
          </div>
        </section>

        <section className="split">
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
      <footer className="quiet">
        <a href={`${REPOSITORY}/issues`}>Report a problem</a>
        <a href={REPOSITORY}>This website on GitHub</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
