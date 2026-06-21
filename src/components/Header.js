import { Header_Logo } from "../../utils/constants";

<script src="http://localhost:8097"></script>

const Header = ()=>{
    return(
        <div className="header">
            <div className="logo-container">
                <img 
                className="logo"
                src={Header_Logo}/>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About US</li>
                    <li>Contact US</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    );
};

export default Header;