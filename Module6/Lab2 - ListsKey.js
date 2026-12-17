class NamesList extends React.Component {

    render() {
        // Key should be unique, so using a constant value like 1 is not a good idea
        // var listItems = this.props.names.map(
        //     (name) => <li key={1}>{name.toUpperCase()}</li>
        // );

        // Key name can be used as a key, but it is not guaranteed to be unique
        // var listItems = this.props.names.map(
        //     (name) => <li key={name}>{name.toUpperCase()}</li>
        // );

        // Using index as a key is not recommended if the list can change, but it is acceptable if the list is static and will not change
        var listItems = this.props.names.map(
            (name, index) => <li key={index}>{name.toUpperCase()}</li>
        );

        return (
            <ul className="names">{listItems}</ul>
        );
    }
}

const names = ['Esther', 'Lily', 'Candace', 'Edward', 'Sidney', 'Ram Niwash', 'Ram Niwash'];

ReactDOM.createRoot(document.getElementById('react-lists'))
    .render(<NamesList names={names} />);
