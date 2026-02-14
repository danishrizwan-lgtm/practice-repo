const Button = ({
    children,
    onClick,
    type = "button",
    variant = "primary",
    className = "",
}) => {
    const styles =
        variant === "primary"
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-white text-blue-600 hover:bg-gray-100";

    return (
        <button
            type={type}
            onClick={onClick}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-md ${styles} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
