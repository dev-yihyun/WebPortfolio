import React from "react";
import blueblur from "../assets/img/blueblur.png";
import emoji from "../assets/img/emoji.png";
import "../style/hero.css";

function Hero() {
    return (
        <section aria-labelledby="hero-title" className="hero-section">
            <img src={blueblur} alt="" aria-hidden="true" className="blueblur" />
            <div className="hero-inner">
                <img src={emoji} alt="Frontend Developer YiHyun" className="emoji" />
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span className="hero-job">Frontend Developer</span>
                        <span className="hero-name">Yi-Hyun</span>
                    </h1>
                    <div className="hero-description">
                        <p>
                            <strong>기술</strong>과 <strong>경험</strong>을 기록하며
                        </p>
                        <p>
                            <strong>더 나은 개발자</strong>가 되기 위해 성장하고 있습니다.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default React.memo(Hero);
