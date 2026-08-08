import React from "react";
import SkillCard from "../components/SkillCard/SkillCard";
import {
    backendSkills,
    databaseSkills,
    frontendSkills,
    languageSkills,
    toolSkills,
} from "../data/skills";
import "../style/skill.css";

function Skill() {
    return (
        <section className="skill-section">
            <div className="skill-header">
                <h2>Skill</h2>
                <p>다양한 프로젝트를 진행하며 경험을 쌓아온 기술들입니다.</p>
            </div>
            <div className="skill-card-grid">
                <SkillCard
                    title="Frontend"
                    description="사용자 중심의 웹 애플리케이션을 개발합니다."
                    skills={frontendSkills}
                />

                <SkillCard
                    title="Backend"
                    description="간단한 API 서버 및 백엔드 기능 구현 경험이 있습니다."
                    skills={backendSkills}
                />
                <SkillCard
                    title="Database"
                    description="CRUD 기능 구현 및 SQL 작성 경험이 있습니다."
                    skills={databaseSkills}
                />
                <SkillCard
                    title="Language"
                    description="기본 문법 학습 및 간단한 실습 프로젝트를 진행한 경험이 있습니다."
                    skills={languageSkills}
                />
                <SkillCard
                    title="Tools"
                    description="협업 및 프로젝트 관리 경험이 있습니다."
                    skills={toolSkills}
                />
            </div>
        </section>
    );
}

export default React.memo(Skill);
// export const skillDescriptions = {
//     frontend:
//         "React와 Next.js를 기반으로 상태 관리, API 연동, 반응형 UI 구현이 가능합니다.",

//     backend:
//         "Node.js와 Firebase를 활용한 간단한 서버 및 백엔드 기능 구현 경험이 있습니다.",

//     database:
//         "MySQL과 Oracle을 사용하여 CRUD 기능 구현 및 SQL 작성이 가능합니다.",

//     tools:
//         "Figma와 Notion을 활용한 협업 및 프로젝트 관리 경험이 있습니다.",

//     language:
//         "Python, Java, Kotlin을 활용한 문제 해결 및 프로젝트 경험을 보유하고 있습니다.",
// };
