import React from "react";
import { FaGithub } from "react-icons/fa";
import Badge from "../Badge/Badge";
import Button from "../Button/Button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../Card/Card";

function ProjectCard({ project }) {
    return (
        <Card className="point-cursor">
            <CardHeader>
                <img src={project.image} alt="project-img" className="project-image" />
            </CardHeader>
            <CardContent>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.summary}</CardDescription>
                {/* css : tech-list? */}
                <div className="tech-stack">
                    {project.tech.map((item, index) => (
                        <Badge key={index} className="badge-color">
                            {item}
                        </Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                {project.github && (
                    <Button variant="outline" size="lg" className="project-btn">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                        >
                            <FaGithub /> GitHub
                        </a>
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}

export default React.memo(ProjectCard);
