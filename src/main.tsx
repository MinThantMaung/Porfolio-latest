import { StrictMode } from "react";
import { preload } from "react-dom";
import { createRoot } from "react-dom/client";

import { RouterProvider } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { router } from './router'
import { initializeTheme } from './theme'
import "./i18n";

initializeTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Analytics />
    <SpeedInsights />
  </StrictMode>,
);