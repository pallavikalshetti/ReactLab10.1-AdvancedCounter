import {useState , useEffect} from 'react';
 const AdvancedCounter = () => {
    const [count , setCount] = useState(0);
    const [history , setHistory] = useState([0]);
    const [step , setStep] = useState(1);
    const [localStorageCount , setlocalStorageCount] = useState([0]);
    const increment = () => setCount(prev=> prev + step);
    const decrement = () => setCount(prev=> prev - step);
    
    localStorage.setItem('count', String(localStorageCount));

    const handleReset = () =>{
        setCount(0); 
        setHistory([0]);
        setStep(1);
    }

    useEffect(() => {
        if (count === 0 && history.length === 1 && history[0] === 0 && localStorageCount[0] === 0) return;
        setHistory(prevHistory => [...prevHistory, count]);
        setlocalStorageCount(prevHistory => [...prevHistory, count])
        localStorage.setItem('count', String(localStorageCount));
    },[count]);
    return (
        <div>
        <h2>Advanced Counter</h2>
            <button onClick={increment}> Increment </button>
            <button onClick={decrement}> Decrement </button>
            <button onClick={handleReset}> Reset </button>
            <div>
                <input type='number' value={step} onChange={(e) => setStep(Number(e.target.value))}/>
            </div>
            <div>
                <strong> Privious Count: {count}</strong>
            </div>
            <div>
                <strong>History: {history.join(', ')}</strong>
            </div>
        </div>
    )
 }

export default AdvancedCounter;