"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollToTop() {
  const pathname = usePathname(); // tracks current route

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to top on route change
  }, [pathname]); // runs whenever the route changes

  return null; // this component renders nothing
}
