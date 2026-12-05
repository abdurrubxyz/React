import Feedbackitem from "../components/Feedbackitem";
import FeedbackContext from "../context/FeedbackContext.jsx";
import { useContext } from "react";

const Feedback = () => {
  const {feedback} = useContext(FeedbackContext);

  // console.log(feedback);

  return (
    <div>
      {feedback.map((items) => (
        <Feedbackitem key={items.id} text={items} />
      ))}
    </div>
  );
};

export default Feedback;
