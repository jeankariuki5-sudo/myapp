import { useState } from "react"

const ThirdComponent = () => {

    // using the useState hook to update the variable number
    const [number, setNumber] = useState(10)
    const [marks, setMarks] = useState(30)
    const [height, setHeight] = useState(1.53)
    const [weight, setWeight] = useState(75)
    const [points, setPoints] = useState(25)

    return (
        <div>
            <h1>Welcome to the ThirdComponent page</h1>
            <p>The current number is:{number}</p>
            <button onClick={() => setNumber(20)}>
                Update number
            </button>
            <p>The current marks is:{marks}</p>
            <button onClick={() => setMarks(100)}>
                Update marks
            </button>
            <p>The current height is:{height}</p>
            <button onClick={() => setHeight(1.62)}>
                Update height
            </button>
            <p>The current weight is:{weight}</p>
            <button onClick={() => setWeight(62)}>
                Update weight
            </button>
            <p>The current points are:{points}</p>
            <button onClick={() => setPoints(60)}>
                Update points
            </button>
        </div>
    )
}
export default ThirdComponent