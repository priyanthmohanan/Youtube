import React from "react";
import Button from "./Button";

const ButtonList = () => {
  const list = [
    "All",
    "Music",
    "Gaming",
    "News",
    "Live",
    "Cricket",
    "Comedy",
    "Cooking",
    "Sports",
    "Movies",
    "Technology",
    "Fashion",
    "Beauty",
    "Learning",
    "Podcast",
  ];

  return (
    <div className="flex items-center gap-2 p-2 overflow-x-auto scrollbar-none">
      {list.map((item) => (
        <Button
          key={item}
          name={item}
        />
      ))}
    </div>
  );
};

export default ButtonList;
