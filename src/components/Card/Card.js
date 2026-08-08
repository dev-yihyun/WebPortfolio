import "./Card.css";

export function Card({ children, className = "", size = "default" }) {
    return <div className={`card card-${size} ${className}`}>{children}</div>;
}

export function CardHeader({ children, className = "" }) {
    return <div className={`card-header ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
    return <h3 className={`card-title ${className}`}>{children}</h3>;
}

export function CardDescription({ children, className = "" }) {
    return <p className={`card-description ${className}`}>{children}</p>;
}

export function CardAction({ children, className = "" }) {
    return <div className={`card-action ${className}`}>{children}</div>;
}

export function CardContent({ children, className = "" }) {
    return <div className={`card-content ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = "" }) {
    return <div className={`card-footer ${className}`}>{children}</div>;
}
