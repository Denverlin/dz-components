import React from 'react';
import '../styles/Search.css'

function Search({placeholder, addClass, name}) {
    if (addClass == undefined) {
        addClass = ""
    }
    return (
        <>

            <input className={"input" + " " + addClass} name={name} placeholder={placeholder} type="text"/>
        </>
    );
}

export default Search;