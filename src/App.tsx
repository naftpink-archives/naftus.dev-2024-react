import "./stylesheets/fontsetup.css";
import "./stylesheets/App.css";
//import { isLocalStorageAvailable } from "./utils/localStorageUtil";
import { RouterProvider } from "@tanstack/react-router";

import { Outlet, RootRoute, Route, Router } from "@tanstack/react-router";
import HomePage from "./pages/HomePage";

const rootRoute = new RootRoute({
    component: () => (
        <>
            <Outlet />
        </>
    ),
});

const indexRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/",
    component: function Index() {
        return <HomePage />;
    },
});

const aboutRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/about",
    component: function About() {
        return <div className="p-2">Hello from About!</div>;
    },
});

const routeTree = rootRoute.addChildren([indexRoute, aboutRoute]);

const router = new Router({ routeTree });

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}

const App = () => {
    /*if (isLocalStorageAvailable()) {
        if (process.env.NODE_ENV === "development")
            console.log("localStorage is available");
        if (!localStorage.getItem("theme")) {
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.setAttribute(
                "data-theme",
                localStorage.getItem("theme")!!,
            );
        }
    }*/
    return <RouterProvider router={router} />;
};

export default App;
