class AnchorLink extends React.Component {

    state = {
        link_counter: 0
    };

    // The increment count which handles an event
    // receives and event object as its input argument
    handleClick = (e) => {

        // TODO while recording: First show the result without this line
        // Then add this line and show the difference
        // The default behavior of the anchor tag is to navigate to the href link. This line prevents that default behavior.
        //e.preventDefault();

        console.log(e.type + ' ' + this.state.link_counter);

        console.log("Hative event: " + e.nativeEvent)

        this.setState(function(prevState, props) {
            return {
                link_counter: prevState.link_counter + 1
            }
        });
    };

    render() {
        return (
            <div>
                <div className="box">
                    <a href="http://www.skillsoft.com" target="_blank"
                       onClick={this.handleClick}>
                        Click me
                     </a>
                </div>
            </div>
        );
    }
}


ReactDOM.createRoot(document.getElementById('outer'))
    .render(<AnchorLink />);
