import React from 'react';
import '../styles/Button.css'

function Button({onclick, text}) {

    return (

        <button onClick={onclick} className={'button'}>{text}</button>

    );
}

export default Button;