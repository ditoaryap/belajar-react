import "./HelloWorld.css";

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
            <h1 className="title">{text.toUpperCase()}</h1>
        </header>
    )
}

function ParagraphHelloWorld() {
    const text = "Selamat belajar ReactJS"
    return (
        <p className="content">
            {text.toUpperCase()}
        </p>
    )
}