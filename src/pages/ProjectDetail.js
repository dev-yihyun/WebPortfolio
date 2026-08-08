import React from "react";
import { FaArrowLeft, FaGithub } from "react-icons/fa";
import Badge from "../components/Badge/Badge";
import Button from "../components/Button/Button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "../components/Card/Card";
import Contribution from "../components/Contribution/Contribution";
import "../style/project-detail.css";

function ProjectDetail({ project }) {
    const handleProjectListClick = () => {
        document
            .querySelector(".project-main-section")
            .scrollIntoView({ behavior: "smooth", block: "center" });
    };
    return (
        <section className="project-detail-section">
            <Card className="project-detail-card">
                <CardHeader>
                    <div className="project-detail-header">
                        <a
                            href="#project"
                            rel="noopener noreferrer"
                            className="project-back-link"
                            onClick={handleProjectListClick}
                        >
                            <FaArrowLeft />
                            프로젝트 목록으로
                        </a>

                        <CardAction>
                            {project.github && (
                                <Button variant="default" size="lg">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link"
                                    >
                                        <FaGithub />
                                        GitHub
                                    </a>
                                </Button>
                            )}
                        </CardAction>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="project-hero">
                        <img
                            src={project.image}
                            alt="project-img"
                            className="project-detail-image"
                        />
                        <div className="project-intro">
                            {/* <CardTitle className="project-title">What is Lorem Ipsum?</CardTitle> */}
                            <h2 className="project-title">{project.title}</h2>
                            <CardDescription className="project-description">
                                {project.summary}
                            </CardDescription>

                            <div className="project-meta">
                                {project.role && (
                                    <div className="project-meta-item">
                                        <h3>역할</h3>
                                        <p>{project.role}</p>
                                    </div>
                                )}
                                {project.team && (
                                    <div className="project-meta-item">
                                        <h3>팀 구성</h3>
                                        <p>{project.team}</p>
                                    </div>
                                )}
                                {project.period && (
                                    <div className="project-meta-item">
                                        <h3>진행 기간</h3>
                                        <p>{project.period}</p>
                                    </div>
                                )}
                                {project.participation && (
                                    <div className="project-meta-item">
                                        <h3>참여 형태</h3>
                                        <p>{project.participation}</p>
                                    </div>
                                )}
                            </div>

                            <div className="tech-list">
                                {project.tech.map((item, index) => (
                                    <Badge className="badge-color" key={index}>
                                        {item}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </CardContent>
                <hr />
                <CardContent>
                    <CardTitle className="cardtitle">주요기능</CardTitle>
                    <Contribution items={project.features} />
                </CardContent>
                <hr />
                <CardContent>
                    <CardTitle className="cardtitle">핵심 기여</CardTitle>
                    <Contribution items={project.contribution} />
                </CardContent>
                <hr />

                <CardContent>
                    <CardTitle className="cardtitle">후기</CardTitle>
                    <CardDescription>{project.review}</CardDescription>
                </CardContent>
            </Card>
        </section>
    );
}
export default React.memo(ProjectDetail);
