import React from 'react';
import './header.scss';
import logo from '../../assets/tmovie.png';
import { Link, useLocation } from 'react-router-dom'


const headerNav = [
    {
        display: 'Home',
        Path: '/'
    },
    {
        display: 'Movies',
        path: '/movie'
    },
    {
        display: 'Tv Series',
        path: '/tv'
    },
];

const Header = () => {
    const { pathname } = useLocation();
    const headerRef = useRef(null);
    const active = headerNav.findIndex(e => e.path === pathname);
    return(
        <div ref ={headerRef} className = "header">
            Header

        </div>
    );
}
export default Header;