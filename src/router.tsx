import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./pages/layout/RootLayout";
import Home from "./pages/Home";
import Stack from "./features/Stack";
import Projects from "./features/Projects";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "stack",
        element: <Stack />,
      },
      {
        path: "projects",
        element: <Projects />,
      },
    ],
  },
]);