import React, { useContext, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import FeedbackContext from "../context/FeedbackContext";

const FeedbackForm = () => {

  const {addFeedback} = useContext(FeedbackContext)

  const [text, settext] = useState("");
  const [message, setMessage] = useState(true)

  const handelFunForTextChange = (e) => {
    const trimtext = e.target.value.trimStart();

    let textError = ""
    if(trimtext.length < 10){
        textError = "Your character must be atleast 10"
        setMessage(textError)
    }
    else {
        setMessage("")
        setMessage(false)
    }

    settext(trimtext);
  };

 const handleSubit = (e) => {
  e.preventDefault()

  const newFeedback = {
    id:uuidv4(),
    text:text
  }

  addFeedback(newFeedback)

  settext("")
 }

  return (
    <div className="card">
      <h1 className="fw-bold mb-4">Add Yours reviews</h1>

      <form onSubmit={handleSubit}>
        <div className="input-group d-flex align-items-center justify-content-center mb-4">
          <input
            type="text"
            placeholder="Enter your idea"
            value={text}
            onChange={handelFunForTextChange}
            className="me-3"
          />
          <button disabled={message}>Send</button>
        </div>

        <h1 className='message'>{message}</h1>
      </form>
    </div>
  );
};

export default FeedbackForm;
