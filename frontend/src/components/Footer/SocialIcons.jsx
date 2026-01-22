import React from "react";

const SocialIcons = ({ Icons }) => {
  return (
    <div className="text-[#ffffff]">
      {Icons.map((icon) => (
        <a 
          key={icon.name} 
          href={icon.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-2 cursor-pointer inline-flex items-center
          rounded-full bg-gray-700 mx-1.5 text-xl hover:text-gray-100 hover:bg-[#D84040]
          duration-300"
        >
          <ion-icon name={icon.name}></ion-icon>
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;

