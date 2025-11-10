import React from "react";
import LeftContect from "./LeftContect";
import RightContent from "./RightContent";

const Page1Content = (props) => {
  
  return (
    
    
    <div className="py-10 flex gap-10 items-center h-[90vh] px-18 overflow-hidden ">
      <LeftContect />
      <RightContent users={props.users}/>
    </div>
  );
};

export default Page1Content;
