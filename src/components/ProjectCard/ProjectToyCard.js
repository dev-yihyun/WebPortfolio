import React from "react";
import { FaGithub } from "react-icons/fa";
import Badge from "../Badge/Badge";
import Button from "../Button/Button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../Card/Card";

function ProjectToyCard({ project }) {
    return (
        <Card>
            <CardHeader className="toy-card-header">
                <img src={project.image} alt="프로젝트 이미지" className="toy-card-image" />

                <div className="toy-card-overlay" />
            </CardHeader>
            <CardContent>
                <div className="toy-card-title-row">
                    <CardTitle>{project.title}</CardTitle>

                    <CardAction>
                        <Button variant="default" size="lg">
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-link"
                            >
                                <FaGithub />
                            </a>
                        </Button>
                    </CardAction>
                </div>

                <div className="tech-stack">
                    {project.tech.map((item, index) => (
                        <Badge className="badge-color" key={index}>
                            {item}
                        </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
export default React.memo(ProjectToyCard);
