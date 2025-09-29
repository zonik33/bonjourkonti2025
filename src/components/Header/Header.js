import React from "react";
import "./Header.css";
import {Link} from "react-router-dom";

const Header = () => {
    const currentPath = window.location.pathname;

    const links = [
        { name: "Главная", href: "/" },
        { name: "Призы", href: "/prizes" },
        { name: "Победители", href: "/winners" },
        { name: "Правила", href: "/rules" },          // без активного состояния
        { name: "Обратная связь", href: "/feedback" }
    ];

    return (
        <header className="header">
            <div className="header__container">
                <Link to="/">
                    <img src="/img/img_8.png" alt="Bonjour Konti" className="header__logo" />
                </Link>

                <nav className="header__nav">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`header__link ${
                                link.href !== "/rules" && currentPath === link.href ? "active" : ""
                            }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <button className="header__account-btn">Личный кабинет</button>
            </div>
        </header>
    );
};

export default Header;
