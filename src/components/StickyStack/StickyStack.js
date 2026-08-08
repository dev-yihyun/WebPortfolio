import "./StickyStack.css";

function StickySection({ children, index }) {
    return (
        <section
            className="sticky-section"
            style={{
                top: `${80 + index * 20}px`,
                zIndex: index + 1,
            }}
        >
            {children}
        </section>
    );
}

export default StickySection;

// function StickyStack({ items }) {
//     return (
//         <section className="sticky-stack">
//             {items.map((item, index) => (
//                 <div
//                     key={index}
//                     className="stack-card"
//                     style={{
//                         top: `${80 + index * 20}px`,
//                         zIndex: index + 1,
//                     }}
//                 >
//                     {item}
//                 </div>
//             ))}
//         </section>
//     );
// }

// export default StickyStack;
