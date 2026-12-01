import React from "react";
import { useDispatch } from "react-redux";
import { closeNav } from "../utils/navSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";

const WatchPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  dispatch(closeNav());
  return (
    <div className="p-5">
      <iframe
        width="800"
        height="500"
        src={`https://www.youtube.com/embed/${searchParams?.get("v")}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
      <CommentsContainer />
    </div>
  );
};    

export default WatchPage;
