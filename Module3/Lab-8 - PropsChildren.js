// The props.children property holds all the elements
// between the component tags

const RedText = (props) => {
    return <div className="red"> {props.children} </div>
}

const GreenText = (props) => {
    return <div className="green"> {props.children} </div>
}

// Children here is only the text element
ReactDOM.createRoot(document.getElementById('outer1'))
.render(<RedText>Hello</RedText>);    

// Here children represents a whole bunch of HTML.
ReactDOM.createRoot(document.getElementById('outer2'))
.render(<GreenText>
        Some more nested elements:
        <span><u>here</u></span> &amp; <span><b><i>here</i></b></span>
    </GreenText>);      

ReactDOM.createRoot(document.getElementById('outer3'))
.render(<RedText>
        Some nested elements:
        <span><i>here</i></span> &amp; <span><b>here</b></span>
    </RedText>); 
