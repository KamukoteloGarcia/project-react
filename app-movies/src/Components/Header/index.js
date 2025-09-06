/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link } from "react-router-dom";
import style from"./Header.module.css";
function Header(){
    return(
<header className={style.header}>
    
    <Link to="/"> <span>CineVerse</span></Link>
    <nav>
        <Link to="/">Home</Link>
        <Link to="/watch"> Assistir</Link>
     
    </nav>
</header>

);

}

export default Header;