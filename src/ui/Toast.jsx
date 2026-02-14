import { useEffect } from "react";

const Toast = ({ message, type = "success", onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const bg =
        type === "success"
            ? "bg-green-200"
            : type === "error"
                ? "bg-red-200"
                : "bg-blue-200";

    return (
        <div
            className={`z-99 fixed top-3 right-1/2 transform translate-x-1/2 px-6 py-3 rounded-lg text-black shadow-xl animate-slideIn ${bg} flex items-center`}
        >
            <p className="text-sm font-semibold">{message}</p>
        </div>
    );
};

export default Toast;
