import React from "react";
import { Link, Navigate } from "@tanstack/react-router";

const NotFoundPage = () => {
    return (
        <Navigate to="/" />
    );
};

export default NotFoundPage;
