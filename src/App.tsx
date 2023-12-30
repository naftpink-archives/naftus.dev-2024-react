import "./stylesheets/fontsetup.css";
import "./stylesheets/App.css";
import { isLocalStorageAvailable } from "./utils/localStorageUtil";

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
  return (
    <div className="content">
      <h1>naftusdev</h1>
      <p>Also known as: naftpunk1337, nafta</p>
      <div className="contact">
        <a className="icons" href="https://github.com/naftusdev" type="button">
          <i className="bi bi-github"></i>
        </a>
      </div>
    </div>
  );
};

export default App;
