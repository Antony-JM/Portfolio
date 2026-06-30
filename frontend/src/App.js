import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "@/App.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import ProjectDetail from "@/pages/ProjectDetail";

// Scrolls to top on route change unless URL has a hash (then let browser handle it).
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        // Allow render to settle
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  return null;
};

const Layout = ({ children }) => (
  <div
    data-testid="app-root"
    className="min-h-screen bg-[#030303] text-white antialiased font-sans selection:bg-[#00E5FF]/30 selection:text-white flex flex-col"
  >
    <Navbar />
    <main data-testid="main-content" className="flex-1">
      {children}
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<ProjectDetail />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
