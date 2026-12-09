import { createContext, useEffect, useState } from "react";
import axios from "axios";

const FeedbackContext = createContext();

export const FeedbackProvider = ({ children }) => {
  const [feedback, setFeedback] = useState([
    // {
    //   id: 1,
    //   text: "this is sample text 1 from context",
    // },
    // {
    //   id: 2,
    //   text: "this is sample text 2 from context",
    // },
    // {
    //   id: 3,
    //   text: "this is sample text 3 from context",
    // },
  ]);

  const [feedbackEdit, setFeedbackEdit] = useState({
    item: {},
    edit: false,
  });

  useEffect(() => {
    console.log("Api Started!...");
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const response = await axios.get(
        "https://6b193d92024dcaf4a4c200e5.mockapi.io/api/v1/Lists",
      );
      console.log(response.data);
      setFeedback(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addFeedback = async (newFeedback) => {
    try {
      const response = axios.post(
        "https://6b193d92024dcaf4a4c200e5.mockapi.io/api/v1/Lists",
        newFeedback,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      setFeedback([response.data, ...feedback]);
    } catch (error) {
      console.log(error);
    }

    setFeedback([...feedback, newFeedback]);
  };

  const deleteFeedback = async (id) => {
    console.log(id);
    try {
      const response = axios.delete(
        `https://6b193d92024dcaf4a4c200e5.mockapi.io/api/v1/Lists/${id}`,
      );

      setFeedback(feedback.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const updatedFeedback = async (id, updateitem) => {
    try {
      const response = axios.post(
        `https://6b193d92024dcaf4a4c200e5.mockapi.io/api/v1/Lists/${id}`,
        updateitem,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      setFeedback(
        feedback.map((item) =>
          item.id === id ? { ...item, ...response.data } : item,
        ),
      );
    } catch (error) {
      console.log(error);
    }

    setFeedbackEdit({
      item: {},
      edit: false,
    });
  };

  const editFeedback = (item) => {
    setFeedbackEdit({
      item: item,
      edit: true,
    });
  };

  return (
    <FeedbackContext.Provider
      value={{
        feedback,
        deleteFeedback,
        addFeedback,
        editFeedback,
        updatedFeedback,
        feedbackEdit,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
};

export default FeedbackContext;
