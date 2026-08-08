import React from "react";

import Badge from "../Badge/Badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../Card/Card";

function SkillCard({ title, description, skills }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
                <hr />
            </CardHeader>

            <CardContent>
                <div className="skill-list">
                    {skills.map((skill) => (
                        <Badge key={skill.name} color={skill.color} icon={skill.icon}>
                            {skill.name}
                        </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

export default React.memo(SkillCard);
