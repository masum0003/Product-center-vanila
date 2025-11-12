import React from 'react';
import { IoNotificationsCircle } from "react-icons/io5";
import "./Navbar.css"


const Navbar = () => {
    return (
        <div className='m-2'>
        <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <a className=" text-xl ml-8"><span id='auction'>Auction</span><span id='gallery'>Gallery</span></a>
            </div>
    <div className="flex-none">
                <ul className="menu menu-horizontal px-1 text-lg font-semibold flex gap-6">
                    <li><a>Home</a></li>
                    <li><a>Auctions</a></li>
                    <li><a>Categories</a></li>
                    <li><a>How it works</a></li>
                  </ul>
            </div>

          

        <div className="flex-1 flex justify-center ">
            <div className="dropdown dropdown-end flex">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle mr-5">
                <div className="indicator">
                <div><IoNotificationsCircle size={40}/></div>
                </div>
            </div>

             <div className="w-10 h-10 overflow-hidden mr-5">
                    <img
                          className="w-full h-full object-cover rounded-full"
                          alt="Tailwind CSS Navbar component"
                         src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"/>
             </div>
            
     </div>
       
  </div>

 </div>
</div>
    );
};

export default Navbar;