class Greeting extends React.Component {
    render() {
        return (
            <div className='prop-class'>
                <h2>{this.props.message}</h2>
            </div>
        );
    }

}

ReactDOM.createRoot(document.getElementById('react-prop1'))
.render(<Greeting message="Hello React Developers!" />);

ReactDOM.createRoot(document.getElementById('react-prop2'))
.render(<Greeting message="React is definitely more fun now, isn't it?" />);