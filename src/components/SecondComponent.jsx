const SecondComponent = () => {

    // declaring variables in react
    let message = "I love programming"
    let age = 20
    let county = "Nairobi"
    let country = "Kenya"
    let weight = 73
    let height = 1.65
    return (
        <div>
            <h1>Welcome to the SecondComponent Page</h1>
            <p>This component demonstrates how variables can be created inside a React function and be displayed dynamically within JSX. It shows how JavaScript logic works together with HTML structure to produce interactive and meaningful user interfaces in modern web applications. </p>
            <h3>{message} and I am {age} years old</h3>
            <h4>I love my county {county} which is found in the country {country}</h4>
            <h5>My weight is {weight}kg and my height is {height}m</h5>
        </div>
    )
}
export default SecondComponent