import { useEffect } from "react";

function CalculatorHTML() {
  useEffect(() => {
    window.location.href = "/Project/Calculator/calculator.html"; // redirect to HTML file
  }, []);

  return null; // nothing rendered in React
}

export default CalculatorHTML;