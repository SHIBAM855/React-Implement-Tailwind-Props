import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {

  
  return (
    <div id='right' className="h-full overflow-x-auto overflow-y-hidden pl-6">
      <div className="flex gap-6 py-6 px-6 snap-x snap-mandatory ">
        
      {
        props.users.map((user,idx)=><RightCard id={idx} users={user} key={user.id} />)  
      }
        
      </div>
    </div>
  );
};

export default RightContent;
