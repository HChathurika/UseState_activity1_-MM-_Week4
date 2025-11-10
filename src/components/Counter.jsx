import './Counter.css';


import { useState } from 'react';

const Counter = () => {
    const [theme, setTheme] = useState('light');
    const [counter, setCounter] = useState(0);


  return (
    <div className={theme}>
      <h1>UseState Component</h1>


      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Toggle Theme</button>

<h2>{counter}</h2>
      <button onClick={() => setCounter(counter+1)}>
        Increment
      </button>
      <button onClick={() => setCounter(counter-1)}>
        Decrement
      </button>
    </div>
  );
};

export default Counter;