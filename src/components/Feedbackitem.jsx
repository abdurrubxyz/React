import React from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import FeedbackContext from "../context/FeedbackContext.jsx";
import { useContext } from "react";

const Feedbackitem = ({ text }) => {
  const {deleteFeedback} = useContext(FeedbackContext);
  return (
    <>
      <div className="card mt-5">
        <div className="card-wrapper">
          <h1>{text.text}</h1>
          <div>
            <div>
              <FaEdit onClick={() => deleteitem(text.id)} />
            </div>
            <div>
              <MdDelete onClick={() => deleteFeedback(text.id)} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Feedbackitem;
