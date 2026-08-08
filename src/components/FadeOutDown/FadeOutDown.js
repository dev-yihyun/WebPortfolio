import React from "react";
import "./FadeOutDown.css";

function FadeOutDown({ children, active = false, duration = 0.6, delay = 0 }) {
    return (
        <div
            className={active ? "fade-out-down" : ""}
            style={{
                animationDuration: `${duration}s`,
                animationDelay: `${delay}s`,
            }}
        >
            {children}
        </div>
    );
}

export default React.memo(FadeOutDown);
/*
<div className={visible ? "fade-in-up" : "fade-out-down"}>
  내용
</div>

.fade-in-up {
  animation: fadeInUp 0.6s ease forwards;
}

.fade-out-down {
  animation: fadeOutDown 0.6s ease forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOutDown {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(30px);
  }
}
*/
