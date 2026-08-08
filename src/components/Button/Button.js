import "./button.css";
/**
 *  <Button>기본 버튼</Button>

      <Button variant="outline">
        아웃라인
      </Button>

      <Button variant="secondary">
        보조 버튼
      </Button>

      <Button variant="destructive">
        삭제
      </Button>

      <Button variant="ghost">
        고스트
      </Button>

      <Button variant="link">
        링크
      </Button>

      <Button size="lg">
        큰 버튼
      </Button>
*/
function Button({ children, variant = "default", size = "default", className = "", ...props }) {
    const classes = ["btn", `btn-${variant}`, `btn-${size}`, className].filter(Boolean).join(" ");

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
}

export default Button;
