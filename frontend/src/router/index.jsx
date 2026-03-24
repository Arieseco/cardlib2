import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../pages/HomePage";
import CardListPage from "../pages/CardListPage";
import CardDetailPage from "../pages/CardDetailPage";
import CardCreatePage from "../pages/CardCreatePage";
import CardEditPage from "../pages/CardEditPage";
import RelicListPage from "../pages/RelicListPage";
import RelicDetailPage from "../pages/RelicDetailPage";
import RelicCreatePage from "../pages/RelicCreatePage";
import RelicEditPage from "../pages/RelicEditPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "cards", element: <CardListPage /> },
      { path: "cards/new", element: <CardCreatePage /> },
      { path: "cards/:id", element: <CardDetailPage /> },
      { path: "cards/:id/edit", element: <CardEditPage /> },
      { path: "relics", element: <RelicListPage /> },
      { path: "relics/new", element: <RelicCreatePage /> },
      { path: "relics/:id", element: <RelicDetailPage /> },
      { path: "relics/:id/edit", element: <RelicEditPage /> },
    ],
  },
]);
