function printHello () {
    console.log("Hello!")
}
function printBye () {
    console.log("Bye!")
}

export default function Button () {
    return (
        <div>
            <button onClick={printHello}>Click me!</button>
            <p onMouseOver={printBye}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse quisquam unde quidem aspernatur facere similique quibusdam architecto obcaecati nulla perspiciatis?</p>
        </div>
    );
}