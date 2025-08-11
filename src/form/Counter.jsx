// export default function Counter() {
//     let counter = 0

//     function handleClick() {
//         counter++;
//         console.log("Counter:", counter);
//     }

//     return (
//         <div>
//             <div>
//                 <button onClick={handleClick}>Increment</button>
//             </div>
//             <h1>Counter : {counter}</h1>
//         </div>
//     )
// }


import { useState } from "react";

export default function Counter() {
    let [counter, setCounter] = useState(0);

    function handleClick() {
        setCounter((c) => c + 1);
        setCounter((c) => c + 1);
        setCounter((c) => c + 1);
        console.log("Counter:", counter);
    }

    return (
        <div>
            <div>
                <button onClick={handleClick}>Increment</button>
            </div>
            <h1>Counter : {counter}</h1>
        </div>
    )
}