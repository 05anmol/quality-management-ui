import { useState } from "react";

function Demo() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default Demo;

// useState
//  ├── stores value
//  ├── survives re-renders
//  └── triggers UI update

// Each state:
//  Independent
//  Triggers re-render

// FLOW
//  User clicks button
//  Browser fires click event
//  React catches it
//  increment() runs
//  setCount() updates state
//  React re-runs component
//  UI updates

// What is DOM? 🤔
// DOM = Document Object Model
// In simple words:
// DOM is how the browser represents your HTML so JavaScript can understand and change it.
// When the browser loads an HTML page:
// It reads your HTML
// Converts it into a tree-like structure
// That structure is called the DOM

//Example
// HTML:
{
  /* <html>
  <body>
    <h1>Hello</h1>
    <button>Click me</button>
  </body>
</html> */
}

// DOM Tree:
// Document
//  └── html
//      └── body
//          ├── h1 ("Hello")
//          └── button ("Click me")
