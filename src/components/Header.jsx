import '../styles/Header.css'
import React from 'react';

function Header() {
    return (
        <header className={'header'}>
<img className="logo" src="../assets/logo.svg" alt=""/>
            <div className="nav">
                <a className="nav-item">Поиск фильмов</a>
                <a className="nav-item">Мои фильмы</a>
                <a className="nav-item">Войти</a>
            </div>
            </header>
    );
}

export default Header;