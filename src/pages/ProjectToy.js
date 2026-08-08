import React, { useRef, useState } from "react";
import { VscTriangleLeft, VscTriangleRight } from "react-icons/vsc";
import ProjectToyCard from "../components/ProjectCard/ProjectToyCard";
import { toyProjects } from "../data/project-toy";
import "../style/project-toy.css";

function ProjectToy() {
    const sliderRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    // 현재 페이지 계산
    const handleScroll = () => {
        const slider = sliderRef.current;

        if (!slider) return;

        const cardWidth =
            slider.firstElementChild.offsetWidth + parseFloat(getComputedStyle(slider).gap);

        const index = Math.round(slider.scrollLeft / cardWidth);

        setCurrentIndex(index);
    };

    // 좌우버튼
    const scrollTo = (direction) => {
        const slider = sliderRef.current;

        if (!slider) return;

        const cardWidth =
            slider.firstElementChild.offsetWidth + parseFloat(getComputedStyle(slider).gap);

        slider.scrollBy({
            left: direction * cardWidth,
            behavior: "smooth",
        });
    };
    if (toyProjects.length === 0) {
        return <div></div>;
    }

    return (
        <section className="project-toy-section">
            <div className="toy-header">
                <h2>Toy Project</h2>
                <p>작은 프로젝트로 학습하며 성장해온 기록입니다.</p>
            </div>
            <div className="project-toy-grid" ref={sliderRef} onScroll={handleScroll}>
                {toyProjects.map((project) => (
                    <ProjectToyCard key={project.id} project={project} />
                ))}
            </div>

            {/* 좌우 버튼 */}
            <div className="toy-page">
                <div className="toy-navigation">
                    <button onClick={() => scrollTo(-1)}>
                        <VscTriangleLeft />
                    </button>
                </div>
                {/* 페이지네이션 */}
                <div className="toy-pagination">
                    {toyProjects.map((_, index) => (
                        <span
                            key={index}
                            className={`dot ${currentIndex === index ? "active" : ""}`}
                        />
                    ))}
                </div>

                <div className="toy-navigation">
                    <button onClick={() => scrollTo(1)}>
                        <VscTriangleRight />
                    </button>
                </div>
            </div>

            {/* <div className="project-toy-grid">
                <ProjectToyCard />
                <ProjectToyCard />
                <ProjectToyCard />
            </div> */}
        </section>
    );
}
export default React.memo(ProjectToy);
