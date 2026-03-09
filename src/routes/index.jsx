import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Peoples from "../pages/Peoples";
import Films from "../pages/Films";
import FilmDetail from "../pages/FilmDetail";
import PeopleDetail from "../pages/PeopleDetail";
import Template from "../Template";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      { path: "/", element: <App /> },
      { path: "/films", element: <Films /> },
      { path: "/films/:id", element: <FilmDetail /> },
      { path: "/peoples", element: <Peoples /> },
      { path: "/peoples/:id", element: <PeopleDetail /> },
    ],
  },
]);
