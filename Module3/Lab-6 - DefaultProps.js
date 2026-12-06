class Student extends React.Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className='student'>
                <div>
                    Student ID: {this.props.id}
                </div>
                <div>
                    Name: {this.props.studentName}
                </div>
                <div>
                    Enrolled: {this.props.enrolled ? 'yes' : 'no'}
                </div>
            </div>
        );
    }
};

// Settings default props
Student.defaultProps = {
    id: 99,
    studentName:'Ram Niwash',
    enrolled: true
};

ReactDOM.render(
    <Student />,
    document.getElementById("react-default-prop")
); 
