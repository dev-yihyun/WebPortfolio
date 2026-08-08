import { useEffect, useRef, useState } from "react";
import "./SectionSlider.css";

export default function SectionSlider({ children }) {
    const pages = Array.isArray(children) ? children : [children];

    const [current, setCurrent] = useState(0);

    const lock = useRef(false);

    useEffect(() => {
        const wheel = (e) => {
            if (lock.current) return;

            lock.current = true;

            if (e.deltaY > 0) {
                setCurrent((prev) => Math.min(prev + 1, pages.length - 1));
            } else {
                setCurrent((prev) => Math.max(prev - 1, 0));
            }

            setTimeout(() => {
                lock.current = false;
            }, 900);
        };

        window.addEventListener("wheel", wheel, {
            passive: true,
        });

        return () => window.removeEventListener("wheel", wheel);
    }, [pages.length]);

    return (
        <div className="section-slider">
            {pages.map((page, index) => (
                <section key={index} className={`page ${current === index ? "active" : ""}`}>
                    {[...Array(10)].map((_, i) => (
                        <div
                            key={i}
                            className="slice"
                            style={{
                                transitionDelay: `${i * 50}ms`,
                            }}
                        />
                    ))}

                    <div className="page-content">{page}</div>
                </section>
            ))}
        </div>
    );
}
