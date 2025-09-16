import React from 'react';
import '../styles/Title.css'

function Title(props) {
    return (
        <div className={'title'}>{props.text}</div>
    );
}

export default Title;