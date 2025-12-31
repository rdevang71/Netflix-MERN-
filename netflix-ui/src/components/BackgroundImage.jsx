import React from "react";
import background from "../assets/bg.jpg";

export default function BackgroundImage() {
  return (
    <div className="absolute inset-0 -z-10 w-full h-full">
      <img
        className="w-full h-full object-cover"
        src={background}
        alt="background"
      />
    </div>
  );
}
