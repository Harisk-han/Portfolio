import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefae0] text-[#2a261e] px-6">
      <div className="text-center">
        <h1 className="font-display text-5xl font-bold mb-3 text-[#8d5b2d]">404</h1>
        <p className="text-lg text-[#4d4739] mb-6">Page not found</p>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-[#d4a373] px-5 py-2.5 text-sm font-semibold text-[#221d15] hover:bg-[#c6915f] transition-colors"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
