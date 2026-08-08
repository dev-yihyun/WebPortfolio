import React, { useEffect, useRef, useState } from "react";
import "./FadeInUp.css";

function FadeInUp({ children, delay = 0, duration = 0.6, once = true }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);

                    if (once) {
                        observer.disconnect();
                    }
                } else if (!once) {
                    setVisible(false);
                }
            },
            {
                threshold: 0.5,
            },
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [once]);

    return (
        <div
            ref={ref}
            className={`fade-in-up ${visible ? "show" : ""}`}
            style={{
                transitionDelay: `${delay}s`,
                transitionDuration: `${duration}s`,
            }}
        >
            {children}
        </div>
    );
}

export default React.memo(FadeInUp);
