import React from "react";
import "./PromoBar.css";
// import promoMan from "../../assets/promo-man.png";

const PromoBar = () => {
    return (
        <section className="promo-bar">
            <div className="promo-bar__container">
                <img src='/img/man-2%201.png' alt="Участвуйте" className="promo-bar__man" />
                <img src='/img/man-mob.png' alt="Участвуйте" className="promo-bar__man-mob" />
                <img src='/img/gifts-mob.png' alt="Участвуйте" className="promo-bar__gifts-mob" />
                <img src='/img/Ellipse%2010.png' alt="Участвуйте" className="promo-bar__ellipce" />
                <img src='/img/img_17.png' alt="Участвуйте" className="promo-bar__star" />
                <p className="promo-bar__text">
    <span className="promo-bar__title">
        Участвуйте в творческом конкурсе
    </span>
                    <br />
                    <a
                        href="https://t.me/renat_agramov_konditer"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="promo-bar__tg-link"
                    >
                        <img src="/img/telegram-icon.png" alt="Telegram" className="promo-bar__tg-icon" />
                        t.me/renat_agramov_konditer
                    </a>
                    <br />
                    <span className="promo-bar__subtitle">
        от Рената Агзамова и получите шанс выиграть еще больше призов!
    </span>
                    <br />
                    <span className="promo-bar__dates">
        Конкурс проводится с 1 по 30 ноября 2025 г.
    </span>
                </p>
                <img src='/img/img_18.png' alt="Участвуйте" className="promo-bar__gifts" />
                <button className="promo-bar__button">Участвовать</button>
            </div>
        </section>
    );
};

export default PromoBar;
