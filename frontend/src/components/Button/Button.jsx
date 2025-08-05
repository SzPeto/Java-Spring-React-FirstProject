import "./Button.css";
import PropTypes from "prop-types";

function Button({ onClick, text="Push me" }){ // object destructuring
    return (
        <button className="base-button" onClick={ onClick }>{ text }</button>
    );
}

Button.propTypes = {
    text: PropTypes.string,
    onClick: PropTypes.func.isRequired
};

export default Button;