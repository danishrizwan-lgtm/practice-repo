import { useState } from "react";
import Button from "../ui/Button";
import Toast from "../ui/Toast";

const BookingForm = () => {
    const [form, setForm] = useState({
        name: "",
        sportType: "",
        date: "",
    });

    const [toast, setToast] = useState(null);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name || !form.sportType || !form.date) {
            setToast({
                message: "All fields are required",
                type: "error",
            });
            return;
        }

        setToast({
            message: "Booking Submitted Successfully!",
            type: "success",
        });

        setForm({
            name: "",
            sportType: "",
            date: "",
        });
    };

    return (
        <section
            id="booking"
            className="py-24 bg-white"
        >
            <div className="max-w-lg mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Book Your Slot
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 bg-gray-50 p-8 rounded-2xl shadow-md"
                >
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <select
                        name="sportType"
                        value={form.sportType}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Select Sport</option>
                        <option value="Cricket">Cricket</option>
                        <option value="Football">Football</option>
                        <option value="Tennis">Tennis</option>
                    </select>

                    <input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <Button type="submit" className="w-full">
                        Submit Booking
                    </Button>
                </form>
            </div>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </section>
    );
};

export default BookingForm;
