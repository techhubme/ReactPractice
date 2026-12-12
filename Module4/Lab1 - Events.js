class Counter extends React.Component {

    state = {
        counter: 0
    };

    // The increment count which handles an event
    // receives and event object as its input argument
    // Using => syntax, the function is bound to the class instance without having to use the bind() method
    // "e" is synthetic event object which is a wrapper around the native event object
    incrementCount = (e) => {
        console.log(e.type + ' ' + this.state.counter);
        this.setState(function (prevState, props) {
            console.log('Prev state: ' + prevState.counter + ', Current state:   ' + this.state.counter);
            console.log("Props Increment: " + props.increment);
            console.log("Props Decrement: " + props.decrement);
            return {
                counter: prevState.counter + props.increment
            }
        });
    };

    decrementCount = (e) => {
        console.log(e.type + ' ' + this.state.counter);

        this.setState(function (prevState, props) {
            console.log('Prev state: ' + prevState.counter + ', Current state:   ' + this.state.counter);
            console.log("Props Increment: " + props.increment);
            console.log("Props Decrement: " + props.decrement);
            return {
                counter: prevState.counter - props.decrement
            }
        });
    };

    mouseEnter = () => {
        console.log('Mouse enter occurred: ' + this.state.counter);
    };

    render() {
        // The onClick handler has to be on the element within
        // the component
        // Event listening can be done on the capture phase
        // by properties with the "Capture" suffix
        return (
            <div>
                <div className="box">
                    {this.state.counter}
                </div>
                <button className="button"
                    onClick={this.incrementCount}
                    onMouseEnter={this.mouseEnter}>
                    +
                </button>
                <button className="button"
                    onClick={this.decrementCount}
                    onMouseEnter={this.mouseEnter}>
                    -
                </button>
            </div>
        );
    }
}

// The onClick event is not on the component, it has to be on
// an element within the component

// TODO whle recording - uncomment each and show in the browser both increment 
// and decrement

ReactDOM.createRoot(document.getElementById('outer'))
    .render(<Counter increment={1} decrement={1} />);

// ReactDOM.createRoot(document.getElementById('outer'))
// .render(<Counter increment={111} decrement={111}/>);