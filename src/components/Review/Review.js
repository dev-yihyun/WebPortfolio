import React from "react";
import { FaBrain, FaChartLine, FaSearch, FaUsers } from "react-icons/fa";
import "./Review.css";

const iconMap = {
    Brain: FaBrain,
    Search: FaSearch,
    Users: FaUsers,
    TrendingUp: FaChartLine,
};

/**
 * Review component
 *
 * @param {Object} props
 * @param {Array<{icon: string, title: string, description: string}>} props.items
 * @returns {JSX.Element|null}
 *
 * @example
 * // projects.js
 * // review: [
 * //   { icon: "Brain", title: "What I Learned", description: "..." },
 * //   { icon: "Search", title: "Problem Solving", description: "..." },
 * //   { icon: "Users", title: "Collaboration", description: "..." },
 * //   { icon: "TrendingUp", title: "Next Improvement", description: "..." },
 * // ]
 *
 * // 사용 예시 (ProjectDetailTab)
 * // import Review from "../components/Review/Review";
 * // <Review items={project.review} />
 */
function Review({ items = [] }) {
    if (!items || items.length === 0) return null;

    return (
        <div className="review-grid">
            {items.map((item, idx) => {
                const Icon = iconMap[item.icon] || FaChartLine;

                return (
                    <article className="review-card" key={idx}>
                        <div className="review-icon">
                            <Icon />
                        </div>

                        <div className="review-body">
                            <h4 className="review-title">{item.title}</h4>
                            <p className="review-desc">{item.description}</p>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export default React.memo(Review);
