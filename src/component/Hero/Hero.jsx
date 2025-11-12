import React from 'react';
import './Hero.css'

const Hero = () => {
    return (
        <div> 
            <div
        // className="hero min-h-screen"
        className="hero h-[500px] w-auto bg-cover bg-center m-5"
        style={{
            backgroundImage:
            "url(https://i.ibb.co.com/1YRwzNjq/Banner-min.jpg)",
        }}>

 
        <div className="hero-overlay bg-opacity-40"></div>
            <div className='container'>
                        
        <div className="hero-content text-neutral-content ">
            <div className="max-w-md">
            <h1 className="mb-5 text-3xl font-bold">Bid on Unique Items from Around the World</h1>
            <p className="mb-5">
                Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
            </p>
            <button className="btn bg-amber-100 p-2 rounded-sm text-black">Explore Auctions</button>
            </div>
        </div>
                </div>
</div>
        </div>
    );
};

export default Hero;