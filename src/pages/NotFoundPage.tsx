import React from "react";
import { Link, Navigate } from "@tanstack/react-router";

const NotFoundPage: React.FC = () => {
    return (
        <Navigate to="/" />
    );
};

export default NotFoundPage;
