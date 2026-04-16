import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />, // Wraps the entire app
        children: [
            {
                path: "/", // Home Page
                element: <Home />,
            },
            {
                path: "books", // All Books Page
                element: <div className="p-10 text-center"><h1>All Available Books</h1></div>,
            },
            {
                path: "dashboard", // Dashboard Page
                element: <div className="p-10 text-center"><h1>Your Dashboard</h1></div>,
            },
        ],
    },
]);
