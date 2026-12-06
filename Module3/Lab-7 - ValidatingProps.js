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
                <div>
                    Campus: {this.props.campus}
                </div>
                <div>
                    Major: {this.props.major}
                </div>
                <div>
                    Courses: {this.props.courses}
                </div>
            </div>
        );
    }
};

// Define the prop types validation for the Student component 
Student.propTypes = {
    id: PropTypes.number,
    studentName: PropTypes.string,
    enrolled: PropTypes.bool,
    major: PropTypes.string.isRequired,
    campus: PropTypes.oneOf(['North', 'South']),

    courses(prop, propName) {
        var propValue = prop[propName];
        
        if (propValue == 'Statistics' || propValue == 'Philosophy') {
            throw Error('Sorry, this course is not offered currently');
        }
    }
}     


Student.defaultProps = {   
    id: 99,
    enrolled: true
};

// TODO recording: Paste in each of these in turn, clear the console in developer tools, and refresh the page and show the result

// Failed prop type: The prop `major` is marked as required in `Student`, but its value is `undefined`.
// ReactDOM.createRoot(document.getElementById('react-default-prop'))
// .render(<Student  />);

// No errors, default props will be used for id and enrolled
// ReactDOM.createRoot(document.getElementById('react-default-prop'))
// .render(<Student  major="Computer Science"/>);

// Invalid prop type for studentName, should be string
// ReactDOM.createRoot(document.getElementById('react-default-prop'))
// .render(<Student studentName={1234} major="Computer Science"/>);

// Invalid prop type courses: Sorry, this course is not offered currently
// ReactDOM.createRoot(document.getElementById('react-default-prop'))
// .render( <Student studentName={"Peter"} 
//              major="Computer Science"
//              courses="Philosophy"/>);

// Invalid prop type for campus, should be one of 'North' or 'South'
// ReactDOM.createRoot(document.getElementById('react-default-prop'))
// .render( <Student studentName={"Peter"} 
//              campus="East"
//              major="Computer Science"
//              courses="Math"/>);

ReactDOM.createRoot(document.getElementById('react-default-prop'))
.render(<Student studentName={"Ram Niwash"} 
             campus="North"
             major="Computer Science"
             courses="Math"/>);














