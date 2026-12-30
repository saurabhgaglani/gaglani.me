import { useEffect, useState, useSyncExternalStore } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Projects from './Projects';
import Blog, { PREFAIL_POST } from './Blog';
import PrefailArticle from './PrefailArticle';
import About from './About';
import Highlights from './Highlights';
import Links from './Links';

function subscribeToHash(callback) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function getHash() {
  return window.location.hash;
}

export default function App() {
  const [dark, setDark] = useState(false);
  const hash = useSyncExternalStore(subscribeToHash, getHash);
  const isArticle = hash === PREFAIL_POST.href || hash.startsWith(`${PREFAIL_POST.href}/`);

  useEffect(() => {
    document.title = isArticle ? `${PREFAIL_POST.title} | Saurabh Gaglani` : 'Saurabh Gaglani';

    if (isArticle) {
      const sectionId = hash.slice(PREFAIL_POST.href.length + 1);
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, isArticle]);

  const toggleDark = () => {
    setDark(d => {
      document.documentElement.classList.toggle('dark', !d);
      return !d;
    });
  };

  return (
    <>
      <Navbar dark={dark} onToggleDark={toggleDark} isArticle={isArticle} />
      <div id="top" className={`${isArticle ? 'max-w-2xl md:max-w-4xl xl:max-w-6xl' : 'max-w-2xl'} mx-auto px-6 pt-24 flex flex-col min-h-screen`}>
        <main className="flex-1">
          {isArticle ? <PrefailArticle /> : (
            <>
              <Hero />
              <div id="projects"><Projects /></div>
              <div id="blog"><Blog /></div>
              <div id="about"><About /></div>
              <div id="highlights"><Highlights /></div>
            </>
          )}
        </main>
        <div id="links"><Links /></div>
      </div>
    </>
  );
}
