import React from 'react'
import { Link } from 'react-router-dom';

export default function RestuarantsHeader() {
  return (
    <div className="flex justify-between px-20 py-5 shadow-2xl">
      <Link to="/">
        <img
          className="w-30 cursor-pointer"
          src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png"
          alt="header"
        />
      </Link>

      <div className="flex items-center gap-2 ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="#FF7E8B"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          aria-labelledby="icon-svg-title- icon-svg-desc-"
          role="img"
          className="sc-rbbb40-0 iRDDBk"
        >
          <title>location-fill</title>
          <path d="M10.2 0.42c-4.5 0-8.2 3.7-8.2 8.3 0 6.2 7.5 11.3 7.8 11.6 0.2 0.1 0.3 0.1 0.4 0.1s0.3 0 0.4-0.1c0.3-0.2 7.8-5.3 7.8-11.6 0.1-4.6-3.6-8.3-8.2-8.3zM10.2 11.42c-1.7 0-3-1.3-3-3s1.3-3 3-3c1.7 0 3 1.3 3 3s-1.3 3-3 3z"></path>
        </svg>
        <input
          className="w-70 border px-3 py-2 rounded shadow-lg bg-white"
          type="text"
          placeholder="Ywca, Ashoka Rd, Hanuman Road Area, Connaught Place, New Delhi"
        />

      <input
        className="w-70 border px-3 py-2 rounded shadow-lg bg-white"
        type="text"
        placeholder="Search for restaurant, cuisine or a dish"
      />
      </div>


      <div className="flex gap-4 text-lg cursor-pointer">
        <button className="cursor-pointer">Log in</button>
        <button className="cursor-pointer">Sign up</button>
      </div>
    </div>
  );
}

