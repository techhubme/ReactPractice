class StatusBox extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            enabled: true,
            message: 'State is enabled'
        }

        // Bind the showMessage method to the component instance
        this.showMessage = this.showMessage.bind(this);
    }

    handleClick = (e) => {

        // Prevent the default action of the event (if any)
        e.preventDefault();

        this.setState(state => ({
          enabled: !state.enabled
        }));
    }

    showMessage() {

        if (this.state.enabled) {
            alert('Are you sure you want to disable this?')
    
            this.setState({
              message: 'State is disabled'
            });
        }
        else {
            alert('Are you sure you want to enable this?')

            this.setState({
              message: 'State is enabled'
            });
        }
    }

    render() {
        return (        
            <div>
                <div className="box">
                    {this.state.message}
                </div>
              
                <button className="button"
                        onClick={(e) => {
                                this.handleClick(e);
                                this.showMessage();
                            }}>
                    {this.state.enabled ? 'Disable' : 'Enable'}
                </button>
            </div>
        );
    }
}

ReactDOM.createRoot(document.getElementById('react-event-toggle'))
    .render(<StatusBox />);
