import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Products } from "./pages/Products";
import { Services } from "./pages/Services";
import { News } from "./pages/News";
import { Contact } from "./pages/Contact";
import { Layout } from "./components/layout/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "products", Component: Products },
      { path: "services", Component: Services },
      { path: "news", Component: News },
      { path: "contact", Component: Contact },
    ],
  },
]);
