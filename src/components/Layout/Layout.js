// src/components/Layout/Layout.jsx
import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import BuyBlock from "../BuyBlock/BuyBlock";

const Layout = ({ children }) => {
    return (
        <div>
            <Header />
            <main>{children}</main>
            <BuyBlock/>
            <Footer />
        </div>
    );
};

export default Layout;