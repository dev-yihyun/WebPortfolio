import React, { useRef, useState } from "react";
import { VscTriangleLeft, VscTriangleRight } from "react-icons/vsc";
import Empty from "../components/Empty/Empty";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import { projects } from "../data/projects";
import "../style/project-main.css";
import ProjectDetailTab from "./ProjectDetailTab";

function ProjectMain() {
    const sliderRef = useRef(null);

    const [currentIndex, setCurrentIndex] = useState(0);

    const [selectedProject, setSelectedProject] = useState(projects[0]);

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

    const handleProjectCardClick = (id) => {
        setSelectedProject(projects[id]);

        document
            .querySelector(".project-detail-section")
            .scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (projects.length === 0) {
        return (
            <section className="project-main-section">
                <div className="project-main-header">
                    <h2>Main Project</h2>
                </div>

                <Empty />
            </section>
        );
    }

    return (
        <>
            <section className="project-main-section">
                <div className="project-main-header">
                    <h2>Main Project</h2>
                    <p>다양한 프로젝트를 경험하며 역량을 쌓아왔습니다.</p>
                    <p className="click-project bouncy">👇 프로젝트를 클릭해 자세히 살펴보세요.</p>
                </div>

                <div className="project-grid" ref={sliderRef} onScroll={handleScroll}>
                    {projects.map((project) => (
                        <div key={project.id} onClick={() => handleProjectCardClick(project.id)}>
                            <ProjectCard key={project.id} project={project} />
                        </div>
                    ))}
                </div>

                <div className="project-main-page">
                    <div className="project-main-navigation">
                        <button onClick={() => scrollTo(-1)}>
                            <VscTriangleLeft />
                        </button>
                    </div>
                    {/* 페이지네이션 */}
                    <div className="project-main-pagination">
                        {projects.map((_, index) => (
                            <span
                                key={index}
                                className={`dot ${currentIndex === index ? "active" : ""}`}
                            />
                        ))}
                    </div>

                    <div className="project-main-navigation">
                        <button onClick={() => scrollTo(1)}>
                            <VscTriangleRight />
                        </button>
                    </div>
                </div>
            </section>
            {/* <ProjectDetail project={selectedProject} /> */}
            <ProjectDetailTab project={selectedProject} />
        </>
    );
}

export default React.memo(ProjectMain);
