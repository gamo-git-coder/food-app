

import Game from "../assets/fodlogo.png"
import {Link} from "react-router"

import { FaHome } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { IoMdSettings } from "react-icons/io";
import { PiGameControllerFill } from "react-icons/pi";
import { FaShoppingCart } from "react-icons/fa";
import { MdContacts } from "react-icons/md";
import fpm from '../assets/food-m.jpg'





function Navi(){
    return(<div className="header bg-cover bg-center bg-no-repeat w-ful  border-2 border-b-[#aeb3d1] flex  justify-between p-[10px]" style={{ backgroundImage: `url(${fpm})` }}>
        <Link to='/'>    
        <img className="gamelogo w-[9rem] rounded-[50%] transition delay-150 duration-300  hover:-translate-y-3 hover:scale-110 "  src= {Game}  />
        </Link>
        <div className="navmenu flex items-center   gap-[4rem]  ">
            <Link className="menu  flex items-center text-[#fff] hover:text-[#0b5fe6] hover:bg-orange-500 rounded" to="/"><FaHome />Home</Link>
            <Link className="menu flex items-center text-[#fff]  hover:text-[#0b5fe6] hover:bg-orange-500 rounded" to="/about"><FcAbout />About</Link>
            <Link className="menu flex items-center text-[#fff]  hover:text-[#0b5fe6] hover:bg-orange-500 rounded" to ="/setting"><IoMdSettings />Setting</Link>
            <Link className="menu flex items-center text-[#fff]  hover:text-[#0b5fe6] hover:bg-orange-500 rounded" to="/Contact"><MdContacts />Contact</Link>
            <Link className="menu flex items-center text-[#fff]  hover:text-[#0b5fe6] hover:bg-orange-500 rounded" to="/Cart"> <FaShoppingCart />Cart</Link>
        </div>
    </div>)
}
export default Navi