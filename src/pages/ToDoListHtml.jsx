import { useEffect } from "react";

function CalculatorHTML() {
  useEffect(() => {
    window.location.href = "/Project/ToDoList/todolist.html"; // redirect to HTML file
  }, []);

  return null; // nothing rendered in React
}

export default CalculatorHTML;