import { StrictMode } from "react";
import { preload } from "react-dom";
import { createRoot } from "react-dom/client";

import { RouterProvider } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import interFontUrl from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";

import { router } from "./router";

import "./index.css";
import "./i18n";

preload(interFontUrl, {
  as: "font",
  type: "font/woff2",
  crossOrigin: "anonymous",
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Analytics />
    <SpeedInsights />
  </StrictMode>,
);