import "./stylesheets/fontsetup.css";
import "./stylesheets/App.css";
import { isLocalStorageAvailable } from "./utils/localStorageUtil";
import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
    RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
const AppRouter = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/">
                <Route index element={<HomePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </>,
    ),
);
const App = () => {
    if (isLocalStorageAvailable()) {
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
    }
    return <RouterProvider router={AppRouter} />;
};

export default App;
