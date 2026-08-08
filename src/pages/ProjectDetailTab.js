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
} from "../components/Card/Card";
import Contribution from "../components/Contribution/Contribution";
import Review from "../components/Review/Review";
import { Feature } from "../components/Tab/FeatureTab";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/Tab/Tab";
import "../style/project-detail.css";

function ProjectDetailTab({ project }) {
    const handleProjectListClick = () => {
        document
            .querySelector(".project-main-section")
            .scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <section className="project-detail-section">
            <Card className="project-detail-card">
                <CardHeader>
                    <div className="project-detail-header">
                        <a
                            href="#project"
                            className="project-back-link"
                            rel="noopener noreferrer"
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
                            <h2 className="project-title">{project.title}</h2>
                            <span className="project-subtitle">{project.summary}</span>

                            <CardDescription className="project-description">
                                {project.description}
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
                    {/* 탭의 위치를 기억하고 싶다면 key 삭제 */}
                    <Tabs defaultValue="feature" key={project.id}>
                        <TabsList variant="line">
                            <TabsTrigger value="feature">Feature</TabsTrigger>
                            <TabsTrigger value="contribution">Contribution</TabsTrigger>
                            <TabsTrigger value="review">Review</TabsTrigger>
                        </TabsList>

                        <TabsContent value="feature">
                            <CardDescription className="tab-description">
                                이 프로젝트에서 구현한 주요 기능과 사용자에게 제공하는 기능들을
                                보여줍니다.
                            </CardDescription>
                            <Feature items={project.features} />
                        </TabsContent>

                        <TabsContent value="contribution">
                            <CardDescription className="tab-description">
                                이 프로젝트에서 제가 구현하고 기여한 부분을 확인할 수 있습니다.
                            </CardDescription>
                            <Contribution
                                summary={project.contributionSummary}
                                items={project.contribution}
                            />
                        </TabsContent>

                        <TabsContent value="review">
                            <CardDescription className="tab-description">
                                이 프로젝트를 진행하며 얻은 경험과 개선점, 배운 내용을 정리했습니다.
                            </CardDescription>
                            <Review items={project.review} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </section>
    );
}
export default React.memo(ProjectDetailTab);
