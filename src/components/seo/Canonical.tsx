import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://minthantmaung.vercel.app";

export default function Canonical() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    let link = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }

    link.href = canonicalUrl;
  }, [pathname]);

  return null;
}