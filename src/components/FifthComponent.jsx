import { useState } from "react"

const FifthComponent = () => {

    const [isVisible, setIsVisible] = useState(false)

    return(
        <div>
            <h1>Welcome to my Fifth Component</h1>
            <p>This component represents another section of the application where additional features or information can be displayed. It highlights how React allows developers to create multiple independent components that work together to form a complete and well-structured web application</p>
            
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible? 'Hide Text' : 'Show Text'}
            </button>
            {isVisible && <p>Hello Friend!</p>}

        </div>
        

    )
}
export default FifthComponent