import React from 'react';
import '../styles/Paragraph.css'

function Paragraph(props) {
    return (
        <div className={'paragraph'}>{props.text}</div>
    );
}

export default Paragraph;