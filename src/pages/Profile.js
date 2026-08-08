import React from "react";
import { FaGithub } from "react-icons/fa";
import tstory from "../assets/icon/tstory.png";
import profile from "../assets/img/profile.png";
import profileData from "../data/profile";
import "../style/profile.css";

function Profile() {
    return (
        <section className="profile-section">
            <div className="profile-sidebar">
                <div className="profile-image-wrapper">
                    <div className="profile-image-bg"></div>

                    <img src={profile} alt="profile" className="profile-image" />
                </div>
            </div>

            <div className="profile-content">
                <div className="profile-header">
                    <h2 className="profile-title">PROFILE</h2>
                </div>

                <div className="profile-body">
                    <div className="profile-intro">
                        <p className="profile-role">
                            <strong>{profileData.role}</strong> 개발자
                        </p>

                        <p className="profile-name">
                            <strong>{profileData.name}</strong>입니다.
                        </p>
                    </div>

                    <div className="profile-social">
                        <a
                            href={profileData.social.blog}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="profile-social-link"
                        >
                            <img src={tstory} alt="blog" className="profile-social-icon" />
                        </a>

                        <a
                            href={profileData.social.github}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="profile-social-link"
                        >
                            <FaGithub className="profile-social-icon" />
                        </a>
                    </div>

                    <div className="profile-item">
                        <h3 className="profile-item-title">학력</h3>
                        <p className="profile-item-text">{`${profileData.education.university} ${profileData.education.major}`}</p>
                    </div>

                    <div className="profile-item">
                        <h3 className="profile-item-title">이메일</h3>
                        <div>
                            {profileData.emails.map((email, index) => (
                                <p className="profile-item-text" key={index}>
                                    {email}
                                </p>
                            ))}
                        </div>
                    </div>
                    {/*  */}
                    {/*  */}
                    <div className="profile-item">
                        <h3 className="profile-item-title">경력</h3>

                        {profileData.careers.map((career) => (
                            <div className="profile-history" key={career.company}>
                                <h4 className="profile-history-title">{career.company}</h4>

                                <p className="profile-history-role">{career.team}</p>

                                <p className="profile-history-date">{career.period}</p>
                            </div>
                        ))}
                    </div>

                    <div className="profile-item">
                        <h3 className="profile-item-title">활동</h3>

                        {profileData.activities.map((activity) => (
                            <div
                                className="profile-history"
                                key={`${activity.title}-${activity.period}`}
                            >
                                <h4 className="profile-history-title">{activity.title}</h4>

                                <p className="profile-history-role">{activity.description}</p>

                                <p className="profile-history-date">{activity.period}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default React.memo(Profile);
