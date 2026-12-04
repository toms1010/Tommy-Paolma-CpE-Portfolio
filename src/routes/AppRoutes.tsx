import { Routes, Route } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Skills } from './pages/Skills';
import { Experience } from './pages/Experience';
import { Achievements } from './pages/Achievements';
import { Education } from './pages/Education';
import { Contact } from './pages/Contact';
import { ProjectDetail } from './ProjectDetail';

/**
 * Application route table.
 *
 * The portfolio is multi-page: each section has its own dedicated URL.
 * Project case studies keep their own dedicated route at /projects/:projectId.
 * Every page is wrapped in the shared Layout shell (Navbar + main + Footer).
 */
export function AppRoutes(): React.JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:projectId" element={<ProjectDetail />} />
        <Route path="skills" element={<Skills />} />
        <Route path="experience" element={<Experience />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="education" element={<Education />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
