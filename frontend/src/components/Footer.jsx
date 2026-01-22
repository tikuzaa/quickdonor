import React from "react";
import SocialIcons from "./Footer/SocialIcons";
import { Icons } from "./Footer/Menus";
// import { Reveal} from "../components/Reveal";

const scriptURL =
  "https://script.google.com/macros/s/AKfycbwlVc58mUgR5ycAJyi2f9BbbzI0PdCu_daCy21NT86H8RjChDjlg1gAZzNTS41PpbR_Vw/exec";

const handleSubmit = async (e) => {
  e.preventDefault();
  const form = new FormData(e.target);

  try {
    const response = await fetch(scriptURL, { method: "POST", body: form });
    if (response.ok) {
      document.getElementById("msg").innerText = "Thank You For Subscribing!";
      e.target.reset(); // Reset form after successful submission
      // Additional logic inside response.ok
      setTimeout(() => {
        document.getElementById("msg").innerText = "";
      }, 3000); // Clear message after 3 seconds
    } else {
      document.getElementById("msg").innerText = "Submission failed. Please try again.";
    }
  } catch (error) {
    console.error("Error!", error.message);
    document.getElementById("msg").innerText = "An error occurred. Try again later.";
  }
};
const Footer = () => {
  return (
    <>
      <footer id="footer" class="bg-[#fd5c63]/20 font-sans dark:bg-gray-900 translate-y-23 pl-10 pr-10">
        <div class="container px-6 pt-10 mx-auto">
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">

            <div class="sm:col-span-2">
              <h1 class="max-w-lg text-[50px] font-semibold tracking-tight text-gray-800 xl:text-[60px] dark:text-white">
                QuickDonor
              </h1>
              <p class="px-2 max-w-lg text-[xl] font-semibold tracking-tight text-gray-800 xl:text-[20px] dark:text-white">
                Connecting Lives in Real-Time
              </p>
            </div>

            <div>
              <p class="font-semibold text-gray-800 dark:text-white">
                Quick Links
              </p>

              <div class="flex flex-col items-start mt-5 space-y-2">
                <a href="#home"><p class="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-[#BE3144]  hover:cursor-pointer hover:text-[#BE3144]">
                  Home
                </p></a>
                <p class="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-[#BE3144] hover:cursor-pointer hover:text-[#BE3144]">
                  Who We Are
                </p>
                <p class="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-[#BE3144]  hover:cursor-pointer hover:text-[#BE3144]">
                  Learn More
                </p>
              </div>
            </div>

            <div>
              <p class="font-semibold text-gray-800 dark:text-white">
              Want to Donate Blood
              </p>

              <div class="flex flex-col items-start mt-5 space-y-2">
                <p class="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400  hover:cursor-pointer hover:text-[#BE3144]">
                About Blood Donation
                </p>
                <p class="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400  hover:cursor-pointer hover:text-[#BE3144]">
                Donation Camps
                </p>
                <a href="/login">
                <p class="text-gray-600 transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400  hover:cursor-pointer hover:text-[#BE3144]">
                Donor Login
                </p></a>
              </div>
            </div>
          </div>

          <hr class="my-6 text-[#fd5c63]/20 md:my-8 dark:text-[#fd5c63]/20 h-2" />

          <div class="flex flex-wrap gap-4 justify-around sm:flex sm:items-center sm:justify-between">

          <div class="flex flex-col hover:cursor-pointer">
              <form class="flex justify-center" name="submit-to-google-sheet" onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="Email"
                  placeholder="Enter your email"
                  class="p-2 border-1 border-gray-300 focus:outline-none focus:border-b-[#BE3144] transition duration-300"
                />
                <button
                  type="submit"
                  class="bg-[#D84040] text-white p-1.5 hover:bg-[#BE3144] transition duration-300"
                >
                  Subscribe
                </button>
              </form>
              <span class="text-xs font-bold text-[#D84040] mt-2" id="msg"></span>
            </div>

            <div class="flex flex-1 gap-4 justify-center items-center hover:cursor-pointer hover:text-[#BE3144] duration-300">
              {/* <h3 class="text-lg font-bold mb-2">Call Us :</h3> */}
              <a
                href="tel:+12345678901"
                class="text-xl min-w-[250px]"
              >
                <span class="text-lg  font-bold mb-2">Call Us :</span> +1 (234) 567-8901
              </a>
            </div>


            <div class="flex gap-4 hover:cursor-pointer">
           <SocialIcons Icons={Icons}/>
            </div>
          </div>
          <p class="font-sans text-gray-500/50 mt-10 text-start md:text-center md:text-lg md:p-4">
          © 2025 Code Red. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
