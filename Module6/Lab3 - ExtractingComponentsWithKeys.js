class Name extends React.Component {
    render() {
        // TODO recording - show this is the wrong thing first
        // Key should be added to the component when it is created, not inside the component itself
        // return (
        //     <li key={this.props.id}>{this.props.name.toUpperCase()}</li>
        // );

        // TODO recording - show this correct one second
        return (
            <li>{this.props.name.toUpperCase()}</li>
        );

    }
}

class NamesList extends React.Component {

    render() {

        // TODO recording - show this is the wrong thing first
        // var listItems = Object.keys(this.props.names).map(
        //     (key, index) => <Name id={key} name={names[key]} />
        // );

        // TODO recording - show this correct one second
        var listItems = Object.keys(this.props.names).map(
            (key, index) => <Name key={key} name={names[key]} />
        );

        return (
            <ul className="names">{listItems}</ul>
        );
    }
}

const names = {
    'id1': 'Esther',
    'id2': 'Lily',
    'id3': 'Candace',
    'id4': 'Edward',
    'id5': 'Sidney',
    'id6': 'Ram Niwash'
};

ReactDOM.createRoot(document.getElementById('react-lists-1'))
    .render(<NamesList names={names} />);

// TODO recording - uncomment this last to show that keys only
// need to be unique amongst siblings
// TODO recording - Inspect elements using Chrome browser tools once you uncomment this

ReactDOM.createRoot(document.getElementById('react-lists-2'))
    .render(<NamesList names={names} />);
