import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "../components/Navigation";
import FooterSection from "../components/FooterSection";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      <Navigation />
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-lg">
          <h1 className="font-oswald text-8xl font-bold text-[#D4AF37] mb-4">404</h1>
          <p className="font-oswald text-2xl uppercase tracking-wider text-white/80 mb-2">
            Page Not Found
          </p>
          <p className="text-white/50 mb-8">
            The page <span className="text-white/70 font-mono">{location.pathname}</span> does not exist.
          </p>
          <Link
            to="/"
            className="inline-block bg-[#D4AF37] hover:bg-[#C5A028] text-black font-oswald text-lg uppercase tracking-wider px-8 py-3 transition-colors duration-300"
          >
            Go Home
          </Link>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default NotFound;
