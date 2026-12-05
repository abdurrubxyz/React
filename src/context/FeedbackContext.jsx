import { createContext, useState } from "react";

const FeedbackContext = createContext();

export const FeedbackProvider = ({ children }) => {
  const [feedback, setFeedback] = useState([
    {
      id: 1,
      text: "this is sample text 1 from context",
    },
    {
      id: 2,
      text: "this is sample text 2 from context",
    },
    {
      id: 3,
      text: "this is sample text 3 from context",
    },
  ]);

  const [feedbackEdit, setFeedbackEdit] = useState({
    item:{},
    edit:false
  })

  const deleteFeedback = (id) => {
    // console.log(id)
    setFeedback(feedback.filter((item) => item.id !== id));
  };

  const addFeedback = (newFeedback) => {
    setFeedback([...feedback, newFeedback]);
  };

  const editFeedback = (item) => {
    console.log(item);
  }

  return (
    <FeedbackContext.Provider value={{ feedback, deleteFeedback, addFeedback, editFeedback }}>
      {children}
    </FeedbackContext.Provider>
  );
};

export default FeedbackContext;
