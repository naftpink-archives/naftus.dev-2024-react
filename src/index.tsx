import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { disableReactDevTools } from "@fvilers/disable-react-devtools";

const root = ReactDOM.createRoot(document.getElementById("root")!);

if (process.env.NODE_ENV !== "development") {
    disableReactDevTools();
}

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
