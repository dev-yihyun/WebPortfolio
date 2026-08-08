import emailjs from "@emailjs/browser";
import React, { useRef, useState } from "react";
import { FaCommentDots, FaEnvelope, FaPaperPlane, FaPen } from "react-icons/fa";
import Button from "../Button/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../Card/Card";
import Input from "../Input/Input";
import Textarea from "../Textarea/Textarea";

function Email() {
    const form = useRef();

    const [email, setEmail] = useState("");
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();

        if (!email.trim() || !title.trim() || !message.trim()) {
            alert("모든 필드를 입력해주세요.");
            return;
        }

        emailjs
            .sendForm(
                process.env.REACT_APP_EMAILJS_SERVICE_ID,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
                form.current,
                {
                    publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
                },
            )
            .then(
                () => {
                    setEmail("");
                    setTitle("");
                    setMessage("");

                    alert("메일이 잘 전달됐어요 😊\n확인 후 빠르게 답변드릴게요!");
                    console.log("SUCCESS!");
                },
                (error) => {
                    alert(
                        "메일 전송이 원활하지 않아요 😥\n깃허브나 다른 방법으로 연락 주셔도 좋아요!",
                    );
                },
            );
    };
    return (
        <Card className="contact-card">
            <CardHeader className="contact-card-header">
                <CardTitle className="contact-card-title">Contact Me</CardTitle>

                <CardDescription className="contact-card-description">
                    채용 문의와 협업 제안은 언제나 환영합니다! <br />
                    React, UI/UX, 협업 중심 개발에 관심이 있으신 분들은 편하게 연락주세요. <br />
                    {/* 어떤 제안도 환영합니다! <br />
                    새로운 프로젝트, 협업, 또는 질문도 언제든 편하게 연락주세요. */}
                </CardDescription>
            </CardHeader>

            <hr className="contact-form-divider" />
            <CardContent className="contact-card-content">
                <form className="contact-form" ref={form} onSubmit={sendEmail}>
                    <label htmlFor="email" className="contact-form-label">
                        이메일
                    </label>

                    <Input
                        icon={<FaEnvelope />}
                        type="email"
                        placeholder="이메일을 입력해 주세요."
                        required
                        //
                        name="from_name"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label htmlFor="Input_Title" className="contact-form-label">
                        제목
                    </label>

                    <Input
                        icon={<FaPen />}
                        placeholder="제목을 입력해 주세요."
                        required
                        //
                        name="Input_Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <label htmlFor="message" className="contact-form-label">
                        메시지
                    </label>
                    <Textarea
                        icon={<FaCommentDots />}
                        rows={10}
                        placeholder="메시지를 입력해주세요."
                        required
                        //
                        name="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />

                    <Button className="contact-submit-button" type="submit" size="lg">
                        <FaPaperPlane />
                        보내기
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}

export default React.memo(Email);
