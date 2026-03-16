import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

import { createBrowserRouter, RouterProvider } from "react-router";
import { Fragment } from "react/jsx-runtime";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/close", element: <Fragment /> },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
