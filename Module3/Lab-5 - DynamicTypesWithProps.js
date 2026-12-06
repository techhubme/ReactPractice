
function Circle(props) {
    const cirStyle = {
        backgroundColor: props.color
    };
    return <div className="circle"
        style={cirStyle}>
    </div>
}

function PurpleCircle(props) {
    return <Circle color="purple"></Circle>
}

function GreenCircle(props) {
    return <Circle color="green"></Circle>
}

function RedCircle(props) {
    return <Circle color="red"></Circle>
}

function BlackCircle(props) {
    return <Circle color="black"></Circle>
}

function RandomCircle(props) {
    const Circles = [
        PurpleCircle,
        GreenCircle,
        RedCircle,
        BlackCircle
    ];

    const AnyCircle = Circles[props.index];
    return <AnyCircle />;
}

ReactDOM.createRoot(document.getElementById('react-dynamic-prop1')).render(<Circle color="pink" />);

ReactDOM.createRoot(document.getElementById('react-dynamic-prop2')).render(<PurpleCircle />);

ReactDOM.createRoot(document.getElementById('react-dynamic-prop3')).render(<GreenCircle />);

ReactDOM.createRoot(document.getElementById('react-dynamic-prop4')).render(<RedCircle />);

ReactDOM.createRoot(document.getElementById('react-dynamic-prop5')).render(<BlackCircle />);

const randomIndex = Math.floor(Math.random() * 4);    
ReactDOM.createRoot(document.getElementById('react-dynamic-prop6')).render(<RandomCircle index={randomIndex} />);

