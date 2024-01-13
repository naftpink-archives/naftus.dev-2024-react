import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage: React.FC = () => {
    return (
        <div className="content">
            <h1>Page Not Found!</h1>
            <h2>
                Return to <Link to="/">Home Page</Link>
            </h2>
        </div>
    );
};

export default NotFoundPage;
