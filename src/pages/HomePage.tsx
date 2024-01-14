import React from "react";
import { Link } from "@tanstack/react-router";

const HomePage: React.FC = () => {
    return (
        <div className="content">
            <h1>naftusdev</h1>
            <p>Also known as: naftpunk1337, nafta</p>
            <div className="contact">
                <Link
                    className="icons"
                    to="https://github.com/naftusdev"
                    type="button"
                >
                    <i className="bi bi-github"></i>
                </Link>
            </div>
        </div>
    );
};

export default HomePage;
