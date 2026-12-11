import { About } from '@/components/home/About';
import { Contact } from '@/components/home/Contact';
import { Cursor } from '@/components/home/Cursor';
import { Experience } from '@/components/home/Experience';
import { Faq } from '@/components/home/Faq';
import { Footer } from '@/components/home/Footer';
import { Hero } from '@/components/home/Hero';
import { HomeProvider } from '@/components/home/HomeProvider';
import { Marquee } from '@/components/home/Marquee';
import { MobileMenu, Nav } from '@/components/home/Nav';
import { NotesPreview } from '@/components/home/NotesPreview';
import { Preloader } from '@/components/home/Preloader';
import { ProjectModal } from '@/components/home/ProjectModal';
import { SearchDialog } from '@/components/home/SearchDialog';
import { Stack } from '@/components/home/Stack';
import { Work } from '@/components/home/Work';
import { ScrollProgress } from '@/components/ScrollProgress';
import { byNewest, getAllNotes, toMeta } from '@/lib/notes';

export default function HomePage() {
  const notes = getAllNotes();
  const latest = byNewest(notes).slice(0, 3).map(toMeta);
  const searchNotes = notes.map((n) => ({ slug: n.slug, title: n.title, tech: n.tech, text: [n.tech, n.summary, n.tags.join(' ')].join(' ') }));

  return (
    <HomeProvider>
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <MobileMenu />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Stack />
        <Experience />
        <NotesPreview notes={latest} />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ProjectModal />
      <SearchDialog notes={searchNotes} />
    </HomeProvider>
  );
}
