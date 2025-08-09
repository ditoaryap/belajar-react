export default function HelloWorld() {
    const props = {
        text: "Hello World from Spread Operator"
    }
    return (
        <div>
            <HeaderHelloWorld {...props} />
            <ParagraphHelloWorld />
        </div>
    )
}

function HeaderHelloWorld({ text = "Hello World from Props" }) {
    return (
        <header>
            <h1 style={{
                color: "red",
                backgroundColor: "aqua"
            }}>{text.toUpperCase()}</h1>
        </header>
    )
}

function ParagraphHelloWorld() {
    const text = "Selamat belajar ReactJS"
    const style = {
        color: "blue",
        backgroundColor: "yellow"
    }
    return (
        <p style={style}>
            {text.toUpperCase()}
        </p>
    )
}