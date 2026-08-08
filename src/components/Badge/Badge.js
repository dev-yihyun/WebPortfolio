import "./Badge.css";

function Badge({ children, icon: Icon, color, className = "" }) {
    return (
        <span
            className={`badge ${className}`}
            style={{
                "--badge-color": color,
            }}
        >
            {Icon && <Icon className="badge-icon" />}
            {children}
        </span>
    );
}

export default Badge;
