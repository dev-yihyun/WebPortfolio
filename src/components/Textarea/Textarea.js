import "./textarea.css";

function Textarea({ className = "", icon, ...props }) {
    return (
        <div className={`textarea-wrapper ${className}`}>
            {icon && <span className="textarea-icon">{icon}</span>}

            <textarea className={`textarea ${icon ? "has-icon" : ""}`} {...props} />
        </div>
    );
}

export default Textarea;
