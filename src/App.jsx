import { useEffect, useState } from "react";
import "./App.css";
import "./index.css";
import Feedback from "./components/Feedback";
import FeedbackForm from "./components/FeedbackForm";

const App = () => {

  // const [count, setCount] = useState(1)

  // useEffect(()=>{
  //   console.log("hello")
  // },[count])

  return (
    <>
      <div className="container-fluid mt-5">
        {/* <button onClick={()=> setCount(count + 1)}>Click</button> */}
        <FeedbackForm />
        <Feedback />
      </div>
    </>
  );
};

export default App;
