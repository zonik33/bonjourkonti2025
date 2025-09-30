import React, { useState } from "react";
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();
    const currentPath = window.location.pathname;
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: "Главная", href: "/" },
        { name: "Призы", href: "/prizes" },
        { name: "Победители", href: "/winners" },
        { name: "Правила", href: "/rules" }, // без активного состояния
        { name: "Обратная связь", href: "/feedback" }
    ];

    const handleAccountClick = () => {
        const isAuthenticated = false; // заглушка
        if (isAuthenticated) {
            navigate("/profile");
        } else {
            navigate("/profile");
        }
        setMenuOpen(false); // закрываем меню после клика
    };

    return (
        <header className="header">
            <div className="header__container">
                <Link to="/">
                    <img src="/img/img_8.png" alt="Bonjour Konti" className="header__logo" />
                </Link>

                {/* Бургер кнопка */}
                <button
                    className={`burger ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Навигация + личный кабинет */}
                <nav className={`header__nav ${menuOpen ? "active" : ""}`}>
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`header__link ${
                                link.href !== "/rules" && currentPath === link.href ? "active" : ""
                            }`}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <button
                        className="header__account-btn"
                        onClick={handleAccountClick}
                    >
                        Личный кабинет
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
