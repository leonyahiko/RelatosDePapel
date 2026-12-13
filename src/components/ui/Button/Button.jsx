import "./Button.css";

export const Button = ({ children, onClick, id, variant }) => {
    const variants = {
        primary: "btnPpal",
        secondary: "btnSecond",
        acent: "btnAcent",
        fullAcent:"btnFullAcent"
    };

    return (
        <button id={id} onClick={onClick} className={`${variants[variant]} button`}>
            {children}
        </button>
    );
};