import React from "react";
import { FaGithub } from "react-icons/fa";
import "../style/footer.css";

import profileData from "../data/profile";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer_content">
                <div className="footer1">
                    <p>해당 사이트는 상업적 목적이 없는 개인 포트폴리오 사이트 입니다.</p>
                </div>
                <div className="footer2">
                    <span>
                        © <a href="{projectList.web}">YiHyun Kim</a> 2024, All rights reserved.
                    </span>
                </div>
                <div className="footer3">
                    <ul>
                        <li>
                            <a
                                href={profileData.social.github}
                                target="_blank"
                                rel="noreferrer noopener"
                            >
                                <FaGithub />
                                Git Hub
                            </a>
                        </li>
                        <li>
                            <a
                                href={profileData.social.blog}
                                target="_blank"
                                rel="noreferrer noopener"
                                id="resume"
                            >
                                Blog
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default React.memo(Footer);
