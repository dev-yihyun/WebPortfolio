import "../Tab/FeatureTab.css";

function FeatureCard({ title, description, items }) {
    return (
        <article className="feature-card">
            <h3 className="feature-title">{title}</h3>

            <p className="feature-description">{description}</p>

            <ul className="feature-list">
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </article>
    );
}

export function Feature({ items }) {
    return (
        <div className="feature-grid-wrapper">
            <div className="feature-grid">
                {items.map((feature) => (
                    <FeatureCard
                        key={feature.title}
                        title={feature.title}
                        description={feature.description}
                        items={feature.items}
                    />
                ))}
            </div>
        </div>
    );
}
