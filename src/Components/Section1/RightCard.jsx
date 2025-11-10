import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  
  console.log(props.users.img);
  
  
  return (
    <div className="h-[500px] mb-8 overflow-hidden relative w-64 shrink-0 rounded-4xl">
      <img
        className="h-full w-full object-cover"
        src={props.users.img}
        alt=""
      />

      <RightCardContent users={props.users}/>
    </div>
  );
};

export default RightCard;
