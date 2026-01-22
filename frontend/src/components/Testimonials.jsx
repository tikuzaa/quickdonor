import React, { useState, useEffect } from "react";
import { Reveal } from "./Reveal/Reveal";
const testimonialList = [
  [
    {
      img: "/Aagnik Ghosh.jpg",
      name: "Aagnik Ghosh",
      position: "Student",
      content:
        "Absolutely mind blowing website. It is about to change a lot of lives. Hope it becomes government aided. The team has done a great job with the software.",
    },
    {
      img: "/Anik Bhunia.png",
      name: "Anik Bhunia",
      position: "Student",
      content:
        "The site is perfect- like covers all the basic needs without doing anything crazy, meeting the basic expectations from such a site. A simple functioning site is definitely better than a complex non functioning one.",
    },
    {
      img: "/Shrabana Bhattacharya.jpg",
      name: "Shrabana Bhattacharya",
      position: "Student",
      content:
        "Your website is doing an incredible job in connecting people with the vital cause of blood donation. It's inspiring to see such a seamless platform that not only raises awareness but also actives helps in saving lives .",
    },
  ],
  [
    {
      img: "/Soham Dutta.jpg",
      name: "Soham Dutta",
      position: "Student",
      content:
        "This platform makes finding blood donors effortless, saving lives with ease. It builds a strong sense of community and responsibility. Highly recommended for both donors and those in need!",
    },
    {
      img: "/Sohini Mandal.jpg",
      name: "Sohini Mandal",
      position: "Student",
      content:
        "This site takes the hassle out of finding blood donors. It's fast, effective, and helps save countless lives. Highly recommended!",
    },
    {
      img: "/Srijani Guha Roy.jpg",
      name: "Srijani Guha Roy",
      position: "Student",
      content:
        "This platform efficiently connects blood donors with those in need, saving lives effortlessly. I love how it fosters community and responsibility. If you want to donate or need a donor, I highly recommend it—it truly makes a difference!",
    },
  ],
  [
    {
      img: "/Swagato Ghosh.jpg",
      name: "Swagato Ghosh",
      position: "Student",
      content:
        "The team made the entire experience smooth and comfortable. It feels great to give back and help save lives. This network makes the process easy and impactful.",
    },
    {
      img: "/Dhiman Majumdar.png",
      name: "Dhiman Majumder",
      position: "Student",
      content:
        "This site makes blood donation easy and accessible, bringing people together for a life-saving cause. A must-use platform for donors and recipients alike!",
    },
    {
      img: "/Nilankur Barik.jpg",
      name: "Nilankur Barik",
      position: "Student",
      content:
        "A game-changer in blood donation—quick, efficient, and community-driven. Whether donating or in need, this platform ensures help is always within reach.",
    },
  ],
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const totalTestimonials = testimonialList.length; 

  // Auto slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % totalTestimonials);
    }, 5000); // Change slides every 5 seconds

    // Cleanup function to clear the interval
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setIndex((prevIndex) => (prevIndex + 1) % totalTestimonials);
  };

  const prevSlide = () => {
    setIndex(
      (prevIndex) =>
        (prevIndex - 1 + totalTestimonials) % totalTestimonials
    );
  };

  return (
	<section className="ezy__testimonial24 light py-14 md:py-24 bg-white dark:bg-[#0b1727] text-zinc-900 dark:text-white">
		
		<div className="container px-0 mx-auto relative">
			<div className="flex items-center justify-center text-center mb-6 md:mb-12">
				<div className="max-w-xl">
					<hr className="w-20 mb-4 border-gray-300 dark:border-gray-600 mx-auto" />
					<Reveal><h2 className="text-7xl font-bold text-[#CD6688] py-8 mt-20">What They Say</h2></Reveal>
				</div>
			</div>
<Reveal>
			<div className="relative overflow-hidden">
				<div
					className="flex transition-transform duration-500"
					style={{ transform: `translateX(-${(index) * 100}%)` }}
				>
					{testimonialList.map((group, groupIndex) => (
						<div className="flex-none w-full" key={groupIndex}>
							<div className="grid grid-cols-3 gap-6">
								{group.map((testimonial, i) => (
									<div className="col-span-3 lg:col-span-1" key={i}>
										<div className="h-full p-8 m-4 xl:p-10 shadow-lg rounded-lg">
											<div className="flex items-center mb-6">
												<div className="mr-3 ml-3">
													<img
														src={testimonial.img}
														alt={testimonial.name}
														className="max-w-full h-auto rounded-full border"
														width="85"
													/>
												</div>
												<div>
													<h4 className="text-xl font-medium">{testimonial.name}</h4>
													<p className="text-sm mb-2">{testimonial.position}</p>
												</div>
											</div>
											<p className="opacity-75 mb-2 text-justify">{testimonial.content}</p>
										</div>
									</div>
								))}
							</div>
						</div>
					))}
				</div>

				{/* Navigation Arrows */}
				<button
					onClick={prevSlide}
					className="absolute left-2 top-1/2 px-3 transform -translate-y-1/2 bg-[#CD6688] text-white p-2 rounded-[6px]"
				>
					&lsaquo;
				</button>
				<button
					onClick={nextSlide}
					className="absolute right-2 top-1/2 px-3 transform -translate-y-1/2 bg-[#CD6688] text-white p-2 rounded-[6px]"
				>
					&rsaquo;
				</button>

				<div className="flex justify-center gap-3 m-0 mt-12">
					{testimonialList.map((_, i) => (
						<button
							className={`w-12 h-[3px] transition-transform ${
								index === i
									? "scale-125 bg-[#CD6688]"
									: "bg-gray-400 dark:bg-slate-800"
							}`}
							key={i}
							onClick={() => setIndex(i)}
						/>
					))}
				</div>
			</div>
      </Reveal>
		</div>
	</section>
);
};

export default Testimonials;
