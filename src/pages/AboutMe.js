import React from "react";
import Rocket from "../assets/img/rocket.png";
import "../style/about-me.css";

function AboutMe() {
    return (
        <section className="about-section">
            <div className="about-left">
                <h2 className="about-title-bg">About Me</h2>

                <img src={Rocket} alt="Rocket" className="about-image" loading="lazy" />
            </div>

            <ul className="about-list">
                <li>
                    <strong>사용하기 쉬운 UI</strong>와 <strong> 기억에 남는 UX</strong>를 만드는
                    즐거움을 느낍니다.
                </li>

                <li>
                    개발은 혼자가 아닌 <strong> 함께 만드는 과정</strong>이라고 생각합니다.
                </li>

                <li>
                    <strong>문제를 분석</strong>하고 <strong> 해결법을 찾는 것</strong>에 즐거움을
                    느낍니다.
                </li>

                <li>
                    <strong>익숙한 것을 새롭게, 가치있게</strong>
                    만드는 것을 좋아합니다.
                </li>

                <li>
                    <strong>코드의 재사용성</strong>을 높이는 것을 좋아합니다.
                </li>
            </ul>
        </section>
    );
}

export default React.memo(AboutMe);
