import React from "react";
import "./contribution.css";

function ContributionCard({ title, description }) {
    return (
        <article className="contribution-card">
            <h3 className="contribution-title">{title}</h3>

            <p className="contribution-description">{description}</p>
        </article>
    );
}

function Contribution({ summary, items }) {
    return (
        <div className="contribution-grid-wrapper">
            <p className="contribution-summary-text">{summary}</p>
            <div className="contribution-grid">
                {items.map((item, index) => (
                    <ContributionCard
                        key={index}
                        title={item.title}
                        description={item.description}
                    />
                ))}
            </div>
        </div>
    );
}

export default React.memo(Contribution);
