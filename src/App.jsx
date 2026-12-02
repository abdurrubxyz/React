import { useState } from "react";
import "./App.css";
import "./index.css";
import Feedback from "./components/Feedback";
import FeedbackForm from "./components/FeedbackForm";

const App = () => {
  return (
    <>
      <div className="container-fluid mt-5">
        <FeedbackForm />
        <Feedback />
      </div>
    </>
  );
};

export default App;
