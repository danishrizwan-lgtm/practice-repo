import { useState } from "react";
import Button from "../ui/Button";
import { TbBuildingStadium } from "react-icons/tb";
import Toast from "../ui/Toast";

const Navbar = () => {
    const [showToast, setShowToast] = useState(false);

    const ShowToast = () => {
        setShowToast(true);
    };

    return (
        <>
            <nav className="fixed w-full bg-white/90 backdrop-blur-md border-b border-orange-100 shadow-sm z-50">
                <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-orange-600 flex items-center gap-2 tracking-wide">

                        Stadium Booking
                    </h1>


                    <div className="hidden md:flex gap-6 items-center font-semibold">
                        <a href="#features" className="text-gray-600 hover:text-black">
                            Features
                        </a>
                        <a href="#booking" className="text-gray-600 hover:text-black">
                            Book Now
                        </a>
                        <Button variant="primary" onClick={ShowToast}>
                            Get Started
                        </Button>
                    </div>
                </div>
            </nav>

            {showToast && (
                <Toast
                    message="We will get back to you soon!"
                    type="success"
                    onClose={() => setShowToast(false)}
                />
            )}
        </>
    );
};

export default Navbar;
