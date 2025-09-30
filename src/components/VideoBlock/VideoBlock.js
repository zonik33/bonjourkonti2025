import React, { useState, useRef } from "react";
import "./VideoBlock.css";
import videoSrc from "../../assc/videos/GettyImages-1132616860.mp4";
import previewImg from "../../assc/images/pre.png";
import playIcon from "../../assc/images/img.png";

const VideoBlock = () => {
    const [playing, setPlaying] = useState(false);
    const videoRef = useRef(null);

    const handlePlay = () => {
        setPlaying(true);
        if (videoRef.current) {
            videoRef.current.play();
        }
    };

    const handleEnded = () => {
        setPlaying(false); // возвращаем на превью
    };

    return (
        <div className="video-block">
            <div className="buy-block__line-wrapper">
                <img src="/img/img_19.png" alt="line" className="buy-line" />
            </div>
            <div className="video-frame">
                {!playing && (
                    <>
                        <img src={previewImg} alt="Превью видео" className="video-preview" />
                        <button className="video-play-btn" onClick={handlePlay}>
                            <img src={playIcon} alt="Play" />
                        </button>
                    </>
                )}
                {playing && (
                    <video
                        ref={videoRef}
                        src={videoSrc}
                        className="video-element"
                        controls
                        autoPlay
                        muted
                        onEnded={handleEnded} // <-- событие окончания
                    />
                )}
            </div>
        </div>
    );
};

export default VideoBlock;
