import React from 'react';
import '../styles/ListItem.css'

function ListItem({title, img}) {

    return (
        <div className={'film-card'}>
            <img className={'film-card__img'} src={img}/>
            <div className={title}>{title}</div>
        </div>
    );
}

export default ListItem;