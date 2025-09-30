import React from "react";
import "./BuyBlock.css";


const BuyBlock = () => {
    return (
        <section className="buy-block">
            <h2>Где купить продукцию</h2>
            <img src="/img/food2k.png" alt="Wildberries" className='buy-block__food2k' />
            <div className="buy-block__logos">
                <img src="/img/img_3.png" alt="Bonjour Konti" />
                <img src="/img/img_4.png" alt="Ozon" />
                <img src="/img/img_5.png" alt="Wildberries" />
            </div>
        </section>

    );
};

export default BuyBlock;
