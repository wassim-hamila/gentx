import React from "react";
import { base44 } from "@/api/base44Client";
import Loader from "@/components/ui/Loader";

export default function ProtectedRoute({ children }) {
  const [isAllowed, setIsAllowed] = React.useState(null);

  React.useEffect(() => {
    let mounted = true;
    const checkAuth = async () => {
      try {
        const me = await base44.auth.me();
        if (!mounted) return;
        if (me?.role === "admin") setIsAllowed(true);
        else {
          window.location.href = "/";
        }
      } catch {
        if (!mounted) return;
        window.location.href = "/login";
      }
    };
    checkAuth();
    return () => (mounted = false);
  }, []);

  if (isAllowed === null) return <Loader />;

  return children;
}
