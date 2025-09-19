import React from 'react';
import '../styles/Search.css'

function Search({placeholder, addClass}) {
    return (
        <>

            <input className={"input" + " " + addClass} placeholder={placeholder} type="text"/>
        </>
    );
}

export default Search;