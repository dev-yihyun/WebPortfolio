import React, { useEffect, useRef, useState } from "react";
import "./SectionAnimation.css";

function SectionAnimation({ children, direction = "up", delay = 0, once = true }) {
    const ref = useRef(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShow(true);

                    if (once) {
                        observer.unobserve(entry.target);
                    }
                } else if (!once) {
                    setShow(false);
                }
            },
            {
                threshold: 0.2,
            },
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [once]);

    return (
        <div className="section-animation-wrapper">
            <div
                ref={ref}
                className={`section-animation ${direction} ${show ? "show" : ""}`}
                style={{ transitionDelay: `${delay}ms` }}
            >
                {children}
            </div>
        </div>
    );
}

export default React.memo(SectionAnimation);
