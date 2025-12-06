import React from 'react'
import {Link} from "react-router-dom"
import Restuarants from './Restuarants';

export default function Hero() {
  return (
    <>
      <div className="w-full h-120 bg-red-200 ">
        <div className="w-130 container mx-auto py-5">
          <h1 className="text-red-500 text-center font-bold text-5xl mt-10">
            What’s waiting for you
          </h1>
          <h1 className="text-center font-bold text-5xl text-red-500 mt-1 mb-5">
            on the app?
          </h1>
          <p className="w-70 text-center contain text-lg leading-tight mx-auto">
            Our app is packed with features that enable you to experience food
            delivery like never before
          </p>
        </div>

        <div className="w-70 container mx-auto">
          <div className="relative">
            <img
              className="w-70 relative"
              src="https://b.zmtcdn.com/data/o2_assets/3f7e2757e62fd22592b879bd56b666011742294630.png"
              alt="pico"
            />

            <div className="h-25 w-26 bg-white absolute top-25 left-21 rounded-xl leading-none shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/cc1caf220c91be38dd94cce12b416fcd1746550226.png"
                alt="picu"
              />
              <p className="text-center">Schedule Your Order</p>
            </div>

            <div className="h-22 w-22 bg-white absolute top-5 left-[-220] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/d0f1639403f80f8f2c19e0d538222e661742455804.png"
                alt="picu"
              />
              <p className="text-center">Healthy</p>
            </div>

            <div className="h-22 w-22 bg-white absolute top-[-20] left-[-120] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/82f145180cd6f920a8a8617dda366a0a1742455963.png"
                alt="picu"
              />
              <p className="text-center">Veg Mode</p>
            </div>

            <div className="h-22 w-22 bg-white absolute top-[120] left-[-220] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/5e7aab0f183b36fc12c29279f0cb55181742462245.png"
                alt="picu"
              />
              <p className="text-center">Plan a Party</p>
            </div>

            <div className="h-22 w-22 bg-white absolute top-[80] left-[-120] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/867f86a10503998e437963bb37c451591742455764.png"
                alt="picu"
              />
              <p className="text-center">Gift Cards</p>
            </div>
            {/* right side */}
            <div className="h-22 w-22 bg-white absolute top-5 right-[-220] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/813952c961fd13588cb71867d84ea7dc1742455815.png"
                alt="picu"
              />
              <p className="text-center">Offers</p>
            </div>

            <div className="h-22 w-22 bg-white absolute top-[-20] right-[-120] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/6e27c9acde6045c272a28e6eb275727e1742455789.png"
                alt="picu"
              />
              <p className="text-center">Gourmet</p>
            </div>

            <div className="h-22 w-22 bg-white absolute top-[120] right-[-220] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/5e973dd10c387878009c66d625ae541a1746550690.png"
                alt="picu"
              />
              <p className="text-center">Collections</p>
            </div>

            <div className="h-22 w-22 bg-white absolute top-[80] right-[-120] rounded-xl shadow-[0_0_5px_black]">
              <img
                className="w-25"
                src="https://b.zmtcdn.com/data/o2_assets/06d090307e02772693ac06123b53459b1742455939.png"
                alt="picu"
              />
              <p className="text-center leading-none">Food on Train</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-80 container mx-auto mt-80">
        <img
          className="w-80"
          src="https://b.zmtcdn.com/data/o2_assets/81ed35564614cbdf5188bb72dc7e57b51739536377.png"
          alt="pico"
        />

        <h1 className="mt-20 text-2xl font-bold text-gray-400 text-center">
          POWERING INDIA’S
        </h1>
        <h1 className="text-2xl font-bold text-gray-400 text-center">
          CHANGING LIFESTYLES
        </h1>
      </div>

      <div className="mt-30 flex px-30 mb-20 gap-10 justify-center">
        <Link to="/restuarants">
          <div className="rounded-2xl bg-red-100 w-60 px-8 py-15 shadow-2xl transform hover:scale-95 duration-200 cursor-pointer">
            <img
              className="w-30 mx-auto rounded-2xl"
              src="https://b.zmtcdn.com/data/o2_assets/d1eee2be61cf47e2332cb7c49475c0981739777714.png"
              alt="picoo"
            />
            <h1 className=" text-xl font-bold text-red-400 text-center mt-3">
              Zomato
            </h1>
            <p className="text-center text-gray-500 text-md mt-3 font-bold">
              Get the app now to start ordering your favorite dishes!
            </p>
          </div>
        </Link>

        <Link to="https://blinkit.com/">
          <div className="rounded-2xl bg-yellow-100 w-60 px-8 py-15 shadow-2xl transform hover:scale-95 duration-200 cursor-pointer">
            <img
              className="w-30 mx-auto rounded-2xl"
              src="https://b.zmtcdn.com/data/o2_assets/071cb96db84f20eea3a39804e113bdee1739777655.png"
              alt="picoo"
            />
            <h1 className=" text-xl font-bold text-yellow-400 text-center mt-3">
              Blinkit
            </h1>
            <p className="text-center text-gray-500 text-md mt-3 font-bold">
              Choose from 10,000+ products & get them delivered in minutes
            </p>
          </div>
        </Link>

        <Link to="https://www.district.in/">
          <div className="rounded-2xl bg-purple-100 w-60 px-8 py-15 shadow-2xl transform hover:scale-95 duration-200 cursor-pointer">
            <img
              className="w-30 mx-auto rounded-2xl"
              src="https://b.zmtcdn.com/data/o2_assets/38bf2d77d9391b8b1866e3ae2b5fe19a1739777683.png"
              alt="picoo"
            />
            <h1 className=" text-xl font-bold text-purple-400 text-center mt-3">
              District
            </h1>
            <p className="text-center text-gray-500 text-md mt-3 font-bold">
              The best of events, movies, dining, and everything you love!
            </p>
          </div>
        </Link>

        <Link to="https://www.hyperpure.com/">
          <div className="rounded-2xl bg-red-100 w-60 px-8 py-15 shadow-2xl transform hover:scale-95 duration-200 cursor-pointer ">
            <img
              className="w-30 mx-auto rounded-2xl"
              src="https://b.zmtcdn.com/data/o2_assets/9207cd0fc68c4ac55cfd3bfa00c02a351739777699.png"
              alt="picoo"
            />
            <h1 className=" text-xl font-bold text-red-400 text-center mt-3">
              hyperpure
            </h1>
            <p className="text-center text-gray-600 text-md mt-3 font-bold">
              Offering complete supply chain solution for your restaurant
            </p>
          </div>
        </Link>
      </div>
    </>
  );
}
