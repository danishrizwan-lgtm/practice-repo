import { TbTicket } from "react-icons/tb";
import Button from "../ui/Button";
import { FaArrowRightLong } from "react-icons/fa6";



const Hero = () => {
    return (
        <section
            className="h-screen flex flex-col justify-center items-center text-center text-white px-6 bg-cover bg-center relative"
            style={{
                backgroundImage:
                    "url('https://media.istockphoto.com/id/1482806682/photo/establishing-shot-of-empty-football-socer-stadium-international-tournament-concept-a-crowd-of.jpg?s=612x612&w=0&k=20&c=8q7eG5cSyuI4YvvKsj-44ZpINEuADC_L08D_1NqpLao=')",
            }}
        >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10">
                <h1
                    className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-wide bg-clip-text text-transparent bg-cover bg-center drop-shadow-lg animate-fadeIn"
                    style={{
                        backgroundImage:
                            "url('https://media.istockphoto.com/id/1482806682/photo/establishing-shot-of-empty-football-socer-stadium-international-tournament-concept-a-crowd-of.jpg?s=612x612&w=0&k=20&c=8q7eG5cSyuI4YvvKsj-44ZpINEuADC_L08D_1NqpLao=')",
                    }}
                >
                    Book Your Favorite <br /> Sports Stadium Easily
                </h1>

                <a href="#booking">
                    <button
                        className="
      group inline-flex items-center gap-2
      px-6 py-3
      text-lg font-semibold text-green-500
      rounded-xl
      backdrop-blur-md bg-green-500/10
      transition-all duration-300
      hover:text-green-400
    "
                    >
                        Book Now

                        <FaArrowRightLong
                            className="transition-transform duration-300 group-hover:translate-x-2"
                        />
                    </button>
                </a>


            </div>
        </section>

    );
};

export default Hero;
