const WelcomeMessage = ({onButtonClick}) => {
    return( <center className="welcome-message">There are no posts yet <br></br>
    <button type="button" className="btn btn-primary" onClick={onButtonClick}>Get Posts from Server</button>
    </center>)
};
export default WelcomeMessage;