import React from "react";
import "./MainBonjourKonti.css";

const MainBonjourKonti = () => {
    return (
        <>
        <section className="main-bonjour">
            <img
                src="/img/img_6.png"
                alt="Продукция Bonjour Konti"
                className="main-bonjour__hero"
            />
            <img
                src="/img/img_7.png"
                alt="Продукция Bonjour Konti"
                className="main-bonjour__hero-rectangle"
            />
            <img src="/img/man1.png" alt="Продукция Bonjour Konti" className="main-bonjour__hero-man" />
            <img src="/img/rec.png" alt="Продукция Bonjour Konti" className="main-bonjour__hero-rec" />
            <img src="/img/Ellipse-rec.png" alt="Продукция Bonjour Konti" className="main-bonjour__hero-el-rec" />
            <img src="/img/img_12.png" alt="Продукция Bonjour Konti" className="main-bonjour__box1" />
            <img src="/img/img_11.png" alt="Продукция Bonjour Konti" className="main-bonjour__bokeh" />
            <img src="/img/img_13.png" alt="Продукция Bonjour Konti" className="main-bonjour__box2" />
            <img src="/img/bonjour-logo.png" alt="Продукция Bonjour Konti" className="main-bonjour__hero-logo" />
            <img src="/img/Ellipse.png" alt="Продукция Bonjour Konti" className="main-bonjour__hero-logo-eclipse" />

            <div className="main-bonjour__container">
                <div className="main-bonjour__text">
                    <h1 className="main-bonjour__title">
                       Всё ради удовольствия!
                    </h1>
                    <ul className="main-bonjour__steps">
                        <li>
                            <span className="number1">1</span>
                            <div className="step-text">
                                <span className="first-word">Покупайте</span> продукцию Bоnjour на сумму от 200 руб.
                            </div>
                        </li>
                        <li>
                            <span className="number2">2</span>
                            <div className="step-text second">
                                <span className="first-word">Регистрируйте</span> чеки на сайте
                            </div>
                        </li>
                        <li>
                            <span className="number3">3</span>
                            <div className="step-text tr">
                                <span className="first-word">Участвуйте</span> в розыгрыше призов
                            </div>
                        </li>
                    </ul>
                    <button className="main-bonjour__button">Загрузить чек</button>

                </div>
                <div className="main-bonjour__image">

                </div>
            </div>
        </section>
            <img src="/img/img_9.png" alt="Продукция Bonjour Konti" className="main-bonjour__hero-mainprize" />
        </>

    );
};

export default MainBonjourKonti;
