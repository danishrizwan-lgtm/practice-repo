const Features = () => {
    const features = [
        {
            title: "Easy Online Booking",
            desc: "Reserve your stadium in just a few clicks.",
        },
        {
            title: "Multiple Sports Support",
            desc: "Cricket, Football, Tennis and more.",
        },
        {
            title: "Real-Time Availability",
            desc: "Instant slot checking system.",
        },
    ];

    return (
        <section
            id="features"
            className="py-24 bg-gray-100"
        >
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
                    Why Choose Us?
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
                        >
                            <h3 className="text-xl font-semibold mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
