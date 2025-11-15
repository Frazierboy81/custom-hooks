import { useState } from "react";
import useDebounce from "../hooks/useDebounce";


function DebounceSearchDemo(){
    const [text, setText] = useState('');
    const [delay, setDelay] =useState(500);
    const debounceValue = useDebounce(text, delay);
    return(
        <div>
            <h3>Debounce Search Demo</h3>
            <label>Debounce Delay (ms):</label>
            <div>Debounced Value(after 500ms):{debounceValue}</div>
            <input type="number" value={delay} onChange={(e) => setDelay(parseInt(e.target.value))}/>

            <br />
            <input placeholder="Search" type="text" onChange={(e) => setText((e.target.value))} />

            <br />
            <div>Current Input:{text}</div>
            
            <div>Simulated Search Results:</div>
            <div>Type to see results.</div>
        </div>
    )
}
export default DebounceSearchDemo;
