import React from "react";
import Header from "../components/Header/Header";
import MainBonjourKonti from "../components/MainBonjourKonti/MainBonjourKonti";
import PrizeCards from "../components/PrizeCards/PrizeCards";
import PromoBar from "../components/PromoBar/PromoBar";
import BuyBlock from "../components/BuyBlock/BuyBlock";
import VideoBlock from "../components/VideoBlock/VideoBlock";
import Footer from "../components/Footer/Footer";

const HomePage = () => {
    return (
        <>
            <Header />
            <MainBonjourKonti />
            <PrizeCards />
            <PromoBar />
            <BuyBlock />
            <VideoBlock />
            <Footer />
        </>
    );
};

export default HomePage;
