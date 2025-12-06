import React from 'react'

export default function Header() {
  return (
    <>
      <div className="w-full h-80 bg-red-700 px-5 py-10 border">
        <div className="w-70 container mx-auto">
          <img
            className="w-70"
            src="https://b.zmtcdn.com/web_assets/8313a97515fcb0447d2d77c276532a511583262271.png"
            alt="logo"
          />
        </div>
        <div className="mt-5 container mx-auto text-center">
          <h1 className="font-bold text-3xl text-white ">India’s #1</h1>
          <h2 className="font-bold text-3xl text-white ">food delivery app</h2>
        </div>
        <p className="text-white w-60 container mx-auto mt-3  text-center">
          Experience fast & easy online ordering on the Zomato app
        </p>
      </div>

      <div className="w-100 flex gap-2 container mx-auto mt-[-35] ">
        <img
          className="w-50 h-15 cursor-pointer transform hover:scale-95 duration-130"
          src="https://b.zmtcdn.com/data/o2_assets/aad864bd17860b27634fe621001c32db1739350431.png"
          alt="picu"
        />
        <img
          className="w-50 h-15 cursor-pointer transform hover:scale-95 duration-130"
          src="https://b.zmtcdn.com/data/o2_assets/df6464de32f4a09262cee301f65aaa661739351256.png"
          alt="picu"
        />
      </div>

      {/* <div className="w-70 text-center container mx-auto mt-17
       bg-[url('https://b.zmtcdn.com/data/o2_assets/901001826baf04838b1bf505176ff0b11742453501.png')] bg-cover bg-center ">
        <h1 className="text-4xl text-red-700 font-bold">
          Better food for more people
        </h1>
        <p className="text-lg leading-tight mt-3 ">
          For over a decade, we’ve enabled our customers to discover new tastes,
          delivered right to their doorstep
        </p>
      </div> */}

      <div
        className="w-full text-center mt-17
         bg-[url('https://b.zmtcdn.com/data/o2_assets/901001826baf04838b1bf505176ff0b11742453501.png')] 
       bg-cover bg-center relative"
      >
        <img
          className="w-60 absolute right-50 top-[-120]"
          src="https://b.zmtcdn.com/data/o2_assets/b4f62434088b0ddfa9b370991f58ca601743060218.png"
          alt="picu"
        />
        <img
          className="w-60 absolute left-60 top-[10]"
          src="https://b.zmtcdn.com/data/o2_assets/110a09a9d81f0e5305041c1b507d0f391743058910.png"
          alt="picu"
        />
        <h1 className=" w-80 text-4xl container mx-auto text-red-700 font-bold">
          Better food for more people
        </h1>
        <p className=" w-70 text-lg leading-tight mt-3 container mx-auto  ">
          For over a decade, we’ve enabled our customers to discover new tastes,
          delivered right to their doorstep
        </p>

        <img
          className="w-60 absolute right-100 top-[100]"
          src="https://b.zmtcdn.com/data/o2_assets/316495f4ba2a9c9d9aa97fed9fe61cf71743059024.png"
          alt="picu"
        />
      </div>

      <div className=" shadow-[0_0_5px_black] rounded flex justify-between w-[50%] mt-50 mb-30 container mx-auto px-4 py-4">
        <div className="flex gap-3 items-center">
          <div>
            <h2 className="text-gray-500 text-2xl font-bold">3,00,000+</h2>
            <p className="text-gray-500">restuarants</p>
          </div>
          <img
            className="w-13"
            src="https://b.zmtcdn.com/data/o2_assets/d19ec60986487a77bcb026e5efc3325f1742908200.png"
            alt="photo"
          />
        </div>

        <div className="flex gap-3 items-center">
          <div>
            <h2 className="text-gray-500 text-2xl font-bold">800+</h2>
            <p className="text-gray-500">cities</p>
          </div>
          <img
            className="w-8"
            src="https://b.zmtcdn.com/data/o2_assets/e7533c4081d6140da37b9f430cb7b8051743006192.png"
            alt="photo"
          />
        </div>

        <div className="flex gap-3 items-center">
          <div>
            <h2 className="text-gray-500 text-2xl font-bold">3,00,000+</h2>
            <p className="text-gray-500">restuarants</p>
          </div>
          <img
            className="w-10"
            src="https://b.zmtcdn.com/data/o2_assets/713443cc5944ce4284d7e49e75e2aacf1742466222.png"
            alt="photo"
          />
        </div>
      </div>
    </>
  );
}
