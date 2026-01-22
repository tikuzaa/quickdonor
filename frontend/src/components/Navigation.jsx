import React from "react";
import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
// import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { HiMiniBars3BottomLeft, HiMiniXMark } from "react-icons/hi2";
import { Bell, User, LogOut, House } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const navigation = [
  { name: "Contact Us", href: "#footer" },
  { name: "About", href: "#works" },
];
const navigation2 = [
  { name: "Contact Us", href: "#footer" },
  { name: "About", href: "#works" },
  { name: "Log In", href: "/login" },
];

const diag = [
  { name: "Edit Profile", href: "/profile" },
];

const Navbar = ({ isScrolled, currentPage }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_BASE_URI}/auth/signout`, {}, { 
        withCredentials: true // Ensures cookies/session are cleared
      });

      // Remove user session (if stored in localStorage)
      localStorage.removeItem("access_token");
      console.log("logged out successfully")

      // Redirect to login page
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err.response?.data || err.message);
    }
  };



  return (
    <header
      className={`sticky 
        ${isScrolled ? "top-3 rounded-[50px] m-4 bg-[#B22222]/90 backdrop-blur-[8px] shadow-lg" :
          `${currentPage === "dashboard" ? "bg-[#B22222]/90" : " "} top-0  backdrop-blur-sm`} 
      z-50 transition-all duration-300`}
    >
      {/* {currentPage === "dashboard" && (
        <div className="lg:flex hidden gap-4 absolute right-6 top-4">
          <Bell className="w-12 h-12 p-2 text-white cursor-pointer hover:text-gray-300 transition" />
          <User className="w-12 h-12 p-2 text-white cursor-pointer hover:text-gray-300 transition" />
          <LogOut className="w-12 h-12 p-2 text-white cursor-pointer hover:text-gray-300 transition" />
        </div>
      )} */}

      <nav
        aria-label="Global"
        className="flex items-center justify-between px-5 py-4 lg:px-8 z-50"
      >

        <div className="flex lg:flex-1">
          <a href="#home" className="-m-1.5 p-1.5">
            <img alt="" src="/logo_blood.png" className="h-15 w-auto" />
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            {/* <span className="sr-only">Open main menu</span> */}
            <HiMiniBars3BottomLeft className="text-red-200 w-6 h-6 z-100" />
          </button>
        </div>
        {currentPage !== "dashboard" && (
          <div className="hidden gap-x-6 lg:flex lg:justify-end items-center tracking-wide">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative text-white after:absolute after:left-0 px-2 py-1 after:bottom-0 
              after:h-[2px] after:w-0 after:bg-[#FFFFFF] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.name}
              </a>
            ))}
            <a
              href="/login"
              className="relative px-2 py-1 text-white transition-all duration-300 rounded border-1 
            border-transparent hover:rounded-lg hover:bg-red-500/40"
            >
              <div className="flex justify-center items-center gap-1">
                Log in
                <img className="h-6 invert" src="/login.png" alt="" />
              </div>
            </a>
          </div>
        )}
        {
          currentPage!=="home" &&(
            <div className="hidden gap-x-6 lg:flex lg:justify-end items-center tracking-wide">
              <a href="/dashboard">
            <House className={`${currentPage === "dashboard"?" ":"hidden"}  w-12 h-12 p-2 text-white cursor-pointer hover:text-gray-300 transition`}></House>
            </a>
            {/* <Bell className={`${currentPage === "dashboard"?" ":"hidden"}  w-12 h-12 p-2 text-white cursor-pointer hover:text-gray-300 transition`} /> */}
            <a href="/profile">
            <User className={`${currentPage === "dashboard"?" ":"hidden"} w-12 h-12 p-2 text-white cursor-pointer hover:text-gray-300 transition`} />
            </a>
            <LogOut onClick={handleLogout} className={`${currentPage === "dashboard"?" ":"hidden"} w-12 h-12 p-2 text-white cursor-pointer hover:text-gray-300 transition`} />
          </div>
          )
        }
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 min-w-screen overflow-y-auto 
        bg-[#841617] px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <img alt="" src="/logo_blood.png" className="h-8 w-auto" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <HiMiniXMark className="text-white w-6 h-6" />
            </button>
          </div>




          <div className="mt-6 flow-root">
            <hr className="w-full pb-4" />
            <div className="-my-6 divide-y divide-white">
              {currentPage !== "dashboard" && (
                <div className="space-y-2 py-6">
                  {navigation2.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-white hover:bg-red-200/10"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}

              {currentPage === "dashboard" && (
                <div className="space-y-2 py-6">
                  
                    <a
                      href="/profile"
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-white hover:bg-red-200/10"
                    >
                      Edit Profile
                    </a>
                    <a
                      onClick={handleLogout}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-white hover:bg-red-200/10 hover:cursor-pointer"
                    >
                      Log Out
                    </a>
                  
                </div>
              )}
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>

  );
};

export default Navbar;
