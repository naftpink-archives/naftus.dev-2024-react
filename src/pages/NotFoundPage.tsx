import React from "react";
import { Link } from "@tanstack/react-router";

const NotFoundPage: React.FC = () => {
    return (
        <div className="content">
            <h1>Page Not Found!</h1>
            <p>
                Return to <Link to="/">Home Page</Link>
            </p>
        </div>
    );
};

export default NotFoundPage;
