import React from "react";

const RightCardContent = (props) => {
  
  return (
    <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between">
      {/* Number Circle */}
      <h2 className="bg-white text-2xl font-semibold rounded-full h-12 w-12 flex justify-center items-center">
        1
      </h2>

      {/* Text and Button Group */}
      <div className="flex flex-col gap-4">
        <p className="text-lg leading-relaxed text-white mb-14">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam nemo
          cum mollitia ex quae harum!
        </p>
        <button className="bg-blue-600 text-white font-semibold px-7 py-3 rounded-full">
          {props.users.tag}
        </button>
        <button></button>
      </div>
    </div>
  );
};

export default RightCardContent;
