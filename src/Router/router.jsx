import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import AboutMe from "../Pages/AboutMe/AboutMe";
import Resume from "../Pages/Resume/Resume";
import Portfolio from "../Pages/Portfolio/Portfolio";
import Blog from "../Pages/Blog/Blog";
import Contact from "../Pages/Contact/Contact";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children:[
        {
            index: true,
            Component: AboutMe
        },
        {
            path: "/resume",
            Component: Resume
        },
        {
            path: "/portfolios",
            Component: Portfolio
        },
        {
            path: "/blogs",
            Component: Blog
        },
        {
            path: "/contact",
            Component: Contact
        },
    ]
  },
]);