import React from "react";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            {/* Центральный большой логотип */}
            <img
                src="/img/img_1.png"
                alt="Bonjour Konti"
                className="footer__logo-hearth"
            />

            {/* Фоновые изображения */}
            <div className="footer__background">
                <img src="/img/img.png" alt="фон нижний" className="footer__bg-lower" />
                <img src="/img/img_2.png" alt="фон верхний" className="footer__bg-upper" />

                <div className="footer__container">
                    {/* Левая колонка */}
                    <div className="footer__col footer__col--left">
                        <div className="footer__company-block">
                            <p className="footer__company">
                                Акционерное общество «КОНТИ-РУС»
                            </p>
                            <p className="footer__info">
                                ОГРН 1024600942959, адрес местонахождения:
                                305000, г. Курск, ул. Золотая, 13, идентификационный номер
                                налогоплательщика (ИНН): 4629046141, КПП: 509950001
                            </p>
                        </div>

                        <div className="footer__email-block">
                            <p className="footer__email-label">E-mail:</p>
                            <a
                                href="mailto:info@bonjour-promo.ru"
                                className="footer__email-link"
                            >
                                info@bonjour-promo.ru
                            </a>
                            <br />
                            <br />
                            <a
                                href="mailto:info@bonjour-promo.ru"
                                className="footer__email-contact"
                            >
                                Связаться с нами
                            </a>
                        </div>
                    </div>

                    {/* Центральная колонка */}
                    <div className="footer__col footer__col--center">
                        <img
                            src="/img/img_3.png"
                            alt="Bonjour Konti"
                            className="footer__logo"
                        />
                        <p>Все права защищены</p>
                    </div>

                    {/* Правая колонка */}
                    <div className="footer__col footer__col--right">
                        <div className="footer__social">
                            <span className="footer__social-label">Мы в соцсетях:</span>
                            <a
                                href="https://vk.com/bonjour"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src="/img/img_24.png"
                                    alt="VK"
                                    className="footer__social-icon"
                                />
                            </a>
                        </div>

                        <p className="footer__promo-text">
                            Общий срок проведения акции с 15.10.2025 г. по 15.02.2026 г.,
                            включая период выдачи призов победителям. Период совершения
                            покупок для участия в акции и регистрации чеков с 15.10.2025 г.
                            по 14.12.2025 г. Информацию об организаторе акции, правилах ее
                            проведения, количестве призов по результатам акции, сроках,
                            месте и порядке их вручения смотрите на bonjour-promo.ru в полных
                            правилах Акции. Внешний вид призов может отличаться от их
                            рекламных изображений. Акция проводится на территории
                            Российской Федерации.
                        </p>

                        <ul className="footer__links">
                            <li>
                                <a href="/rules.pdf" className="footer__link-main">
                                    Правила акции
                                </a>
                            </li>
                            <li>
                                <a href="/privacy.pdf" className="footer__link-secondary">
                                    Политика обработки персональных данных
                                </a>
                            </li>
                            <li>
                                <a href="/consent.pdf" className="footer__link-secondary">
                                    Согласие на обработку персональных данных
                                </a>
                            </li>
                            <li>
                                <a href="/consent-distribution.pdf" className="footer__link-secondary">
                                    Согласие на обработку персональных данных, разрешенных для
                                    распространения
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
