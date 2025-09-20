import ListItem from './ListItem.jsx'
import '../styles/List.css'
import React from 'react';

function List({data}) {
    
    return (
        <div className={"list"}>
            {data.length === 0 ? <p>СПИСОК ПУСТ</p> : data.map(item => <ListItem key={item.id} title={item.title}
                                                                                 img={item.img}/>)}
        </div>
    );
}

export default List;