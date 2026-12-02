import React from "react";
import { commentsData } from "../utils/constant";


const CommentsContainer = () => {
  
  const Comment = ({ data }) => {
    const { name, comment, reply } = data;
    return (
      <div className="flex gap-2 my-2  bg-gray-100 rounded-lg p-1">
        <img
          className="w-12 h-12"
          alt="user"
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        />
        <div className="ml-2">
          <p className="font-bold">{name}</p>
          <p>{comment}</p>
        </div>
      </div>
    );
  };

  const CommentList = ({ comments }) => {
    return comments.map((comment, index) => (
      <div key={index}>
        <Comment data={comment} />
        <div className="ml-5 border-l-2 border-gray-200 pl-5">
          <CommentList comments={comment.reply} />
        </div>
      </div>
    ));
  };

  return (
    <div>
      <h1 className="font-bold text-2xl p-2">Comments:</h1>
      <div className="ml-5 w-196">
        <CommentList comments={commentsData} />
      </div>
    </div>
  );
};

export default CommentsContainer;
