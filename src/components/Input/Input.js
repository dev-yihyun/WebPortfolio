import "./input.css";

function Input({ className = "", type = "text", icon, ...props }) {
    return (
        <div className={`input-wrapper ${className}`}>
            {icon && <span className="input-icon">{icon}</span>}

            <input type={type} className={`input ${icon ? "has-icon" : ""}`} {...props} />
        </div>
    );
}

export default Input;
