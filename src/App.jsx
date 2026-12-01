import { useState } from "react";
import "./App.css";
import "./index.css";
import Feedback from "./components/Feedback";
import Profile from "./components/Profile";
import userContext from "./userContext";
import Hello from "./components/Hello";
import FeedbackForm from "./components/FeedbackForm";

const App = () => {
  const [feedback, setFeedback] = useState([
    {
      id: 1,
      text: "this is text 1",
    },
    {
      id: 2,
      text: "this is text 2",
    },
    {
      id: 3,
      text: "this is text 3",
    },
  ]);

  const [helloMsg, setHelloMsg] = useState(["hello", "hi", "what up!"]);

  const deleteFeedback = (id) => {
    setFeedback(feedback.filter((item) => item.id !== id));
  };

  const addFeedback = (newFeedback) => {
    setFeedback([...feedback, newFeedback]);
  };

  return (
    <>
      <div className="container-fluid mt-5">
        <FeedbackForm handelAdd={addFeedback} />
        <Feedback feedback={feedback} deleteitem={deleteFeedback} />

        {/* <userContext.Provider value="abdurrub">
        <Profile />
      </userContext.Provider> */}

        {/* <Hello helloMsgProp={helloMsg} /> */}
      </div>
    </>
  );
};

export default App;
