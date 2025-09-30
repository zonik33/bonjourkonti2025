// src/pages/ProfilePage.jsx
import React from "react";
import Layout from "../components/Layout/Layout";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "./ProfilePage.css";

const ProfilePage = () => {
    // Моки для чеков
    const checks = [
        { id: 1, date: "20.09.2025", status: "Зачислен", img: "/img/check-example.png" },
        { id: 2, date: "18.09.2025", status: "Ожидает проверки", img: "/img/check-example.png" },
        { id: 3, date: "15.09.2025", status: "Отклонен", img: "/img/check-example.png" },
    ];

    // Моки для призов
    const prizes = [
        { id: 1, title: "Подарочный сертификат 1000 ₽", img: "/img/prize-example.png" },
        { id: 2, title: "Подарочный сертификат 2000 ₽", img: "/img/prize-example.png" },
        { id: 3, title: "Скидка 15% в Wildberries", img: "/img/prize-example.png" },
    ];

    return (
        <Layout>
            <section className="profile-page">
                <img src="/img/img_25.png" alt="Bonjour Konti" className="profile-page__main" />

                {/* Заголовок и приветствие идут поверх фона */}
                <h1 className="profile-page__title">Личный кабинет</h1>
                <p className="profile-page__welcome">
                    Здравствуйте, Константин Л. <a href="#">Выйти</a>
                </p>

                {/* Белый контейнер только для карточек */}
                <div className="profile-page__container">
                    <div className="profile-page__content">
                        {/* Мой профиль */}
                        <div className="profile-card">
                            <h2 className="profile-card__title">Мой профиль</h2>
                            <form className="profile-form">
                                <p className="profile-form__label">Имя</p>
                                <input type="text" value="Константин" readOnly />

                                <p className="profile-form__label">Фамилия</p>
                                <input type="text" value="Л." readOnly />

                                <p className="profile-form__label">Отчество</p>
                                <input type="text" value="Иванович" readOnly />

                                <p className="profile-form__label">Телефон</p>
                                <input type="tel" value="+7 (900) 123-45-67" readOnly />

                                <p className="profile-form__label">E-mail</p>
                                <input type="email" value="example@mail.com" readOnly />

                                <p className="profile-form__label">Город / Иной населенный пункт</p>
                                <input type="text" value="Москва" readOnly />

                                <p className="profile-form__label">Пароль</p>
                                <input type="password" placeholder="Введите новый пароль" />

                                <button type="submit" className="btn">
                                    Сохранить изменения
                                </button>
                            </form>
                        </div>

                        {/* Мои чеки */}
                        <div className="checks-card">
                            <h2 className="checks-card__title">Мои чеки</h2>
                            <Swiper
                                modules={[Navigation]}
                                navigation
                                spaceBetween={20}
                                slidesPerView={1}
                                className="checks-slider"
                            >
                                {checks.map((check) => (
                                    <SwiperSlide key={check.id}>
                                        <div className="check-item">
                                            <img src={check.img} alt="Чек" />
                                            <p>Дата загрузки: {check.date}</p>
                                            <p>Статус: {check.status}</p>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                            <button className="btn">Загрузить новый чек</button>
                        </div>

                        {/* Мои призы */}
                        <div className="prizes-card">
                            <h2 className="prizes-card__title">Мои призы</h2>
                            <Swiper
                                modules={[Navigation]}
                                navigation
                                spaceBetween={20}
                                slidesPerView={1}
                                className="prizes-slider"
                            >
                                {prizes.map((prize) => (
                                    <SwiperSlide key={prize.id}>
                                        <div className="prize-item">
                                            <img src={prize.img} alt="Приз" />
                                            <p>{prize.title}</p>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </section>

        </Layout>
    );
};

export default ProfilePage;
