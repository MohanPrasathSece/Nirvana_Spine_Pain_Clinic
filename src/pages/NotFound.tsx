import { useLocation } from "react-router-dom";
import { useEffect } from "react";

import SEO from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <SEO
        title="404 Not Found | Nirvana Spine & Pain Clinic"
        description="The page you are looking for does not exist."
        noindex={true}
      />
      <div className="text-center">
        <a href="/" className="inline-block mb-6">
          <img
            src="/logo-nobg.png"
            alt="Nirvana Spine & Pain Clinic Logo"
            className="h-20 w-auto mx-auto"
          />
        </a>
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
