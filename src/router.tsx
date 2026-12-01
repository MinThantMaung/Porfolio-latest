import { createBrowserRouter } from "react-router-dom";

import RootLayout from "./pages/layout/RootLayout";
import ErrorPage from "./pages/errors/ErrorPage";
import NotFoundPage from "./pages/errors/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,

    children: [
      {
        index: true,
        lazy: async () => {
          const mod = await import("./pages/Home");

          return { Component: mod.default };
        },
      },
      {
        path: "stack",
        lazy: async () => {
          const mod = await import("./features/Stack");

          return { Component: mod.default };
        },
      },
      {
        path: "projects",
        lazy: async () => {
          const mod = await import("./features/Projects");

          return { Component: mod.default };
        },
      },
      {
        path: "blog",
        lazy: async () => {
          const mod = await import("./features/Blog/pages/Blog");

          return { Component: mod.default };
        },
      },
      {
        path: "blog/:slug",
        lazy: async () => {
          const mod = await import(
            "./features/Blog/pages/BlogDetail"
          );

          return { Component: mod.default };
        },
      },
    ],
  },

  // Standalone 404 page without RootLayout
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);