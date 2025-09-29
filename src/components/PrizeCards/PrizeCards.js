import React from "react";
import "./PrizeCards.css";
import {Link} from "react-router-dom";

const PrizeCards = () => {
    return (
        <section className="prizes">
            <div className="prizes__container">
                <div className="prizes__card1">
                    <h3>Призы II категории</h3>
                    <img src="/img/img_14.png" alt="Bonjour Konti" className="prize__card" />
                    <p className="prizes__card-text">Подарочный сертификат номиналом</p>
                    <p className="prizes__card-price">3 000 ₽</p>
                </div>
                <div className="prizes__card1">
                    <h3 className="caps">ГЛАВНЫЙ ПРИЗ</h3>
                    <img src="/img/img_15.png" alt="Bonjour Konti" className="prize__card" />
                    <p className="prizes__card-text">Денежный приз в размере</p>
                    <p className="prizes__card-price">1 000 000 ₽</p>
                </div>
                <div className="prizes__card-li">
                    <h3>Призы I категории</h3>
                    <img src="/img/img_16.png" alt="Bonjour Konti" className="prize__card" />
                    <p>
                        <span className="dot">Сертификат</span> 10 000 ₽ в М-видео
                    </p>
                    <p>
                        <span className="dot">Эксклюзивный фартук</span>{" "}
                        <span className="autograph">с автографом Р. Агзамова</span>
                    </p>
                    <p>
                        <span className="dot">Набор</span> продукции Бонжур
                    </p>
                </div>
            </div>

            {/* Кнопка под карточками */}
            <div className="prizes__button-wrapper">
                <a href="/prizes" className="prizes__button">
                    Подробнее о призах
                    <img src="/img/arrow-right.png" alt="arrow" className="prizes__button-arrow" />
                </a>
            </div>
        </section>
    );
};

export default PrizeCards;
