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

  const deleteFeedback = (id) => {
    // console.log(id)
    setFeedback(feedback.filter((item) => item.id !== id));
  };

  const addFeedback = (newFeedback) => {
    setFeedback([...feedback, newFeedback]);
  };

  return (
    <FeedbackContext.Provider value={{ feedback, deleteFeedback, addFeedback }}>
      {children}
    </FeedbackContext.Provider>
  );
};

export default FeedbackContext;
