import "./header.css"
import { Link } from "react-router-dom"
export default function Header(){
    return(
        <header>

            <nav>
                <Link to={"/"}>Home</Link>
               
                <a href=""><p>Favoritos</p></a>
                 <Link to={"/videos"}>Aulas</Link>
            </nav>


        </header>
    )


}