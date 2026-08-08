import React from "react";

import { FaEnvelope, FaGithub, FaMapMarkerAlt } from "react-icons/fa";
import tstory from "../assets/icon/tstory.png";
import { Card, CardContent, CardDescription, CardTitle } from "../components/Card/Card";
import profileData from "../data/profile";

import Email from "../components/Email/Email";
import "../style/contact.css";

function Contact() {
    return (
        <section className="contact-section">
            <div className="contact-intro">
                <h2 className="contact-title">
                    Thank
                    <span> you</span>
                </h2>

                <hr className="contact-divider" />

                <div className="contact-message">
                    <p>좋은 서비스는 좋은 사람들과의 협업에서 시작된다고 믿습니다.</p>
                    <p>
                        팀에는 신뢰를, 서비스에는 가치를 더하는 프론트엔드 개발자로 함께하고
                        싶습니다.
                    </p>
                </div>

                <div className="contact-info-list">
                    <Card className="contact-info-card">
                        <CardContent className="contact-info-content">
                            <div className="contact-info-icon">
                                <FaEnvelope />
                            </div>
                            <div>
                                <CardTitle>Email</CardTitle>
                                <CardDescription>{profileData.emails[0]}</CardDescription>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="contact-info-card">
                        <CardContent className="contact-info-content">
                            <div className="contact-info-icon">
                                <FaGithub />
                            </div>
                            <div>
                                <CardTitle>GitHub</CardTitle>
                                <CardDescription>
                                    <a
                                        href={profileData.social.github}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                    >
                                        {profileData.social.github}
                                    </a>
                                </CardDescription>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="contact-info-card">
                        <CardContent className="contact-info-content">
                            <div className="contact-info-icon">
                                <img src={tstory} alt="blog" className="profile-social-icon" />
                            </div>
                            <div>
                                <CardTitle>Blog</CardTitle>
                                <CardDescription>
                                    <a
                                        href={profileData.social.blog}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                    >
                                        {profileData.social.blog}
                                    </a>
                                </CardDescription>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="contact-info-card">
                        <CardContent className="contact-info-content">
                            <div className="contact-info-icon">
                                <FaMapMarkerAlt />
                            </div>
                            <div>
                                <CardTitle>Location</CardTitle>
                                <CardDescription>{profileData.location.base}</CardDescription>
                                <CardDescription>{profileData.location.note}</CardDescription>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="contact-form-wrapper">
                <Email />
            </div>
        </section>
    );
}

export default React.memo(Contact);
