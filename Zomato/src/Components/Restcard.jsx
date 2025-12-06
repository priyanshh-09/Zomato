import React from 'react'

export default function Restcard({res}) {
    // console.log(res?.featuredImage);
    const imgSrc = res?.image || 'https://via.placeholder.com/400x300?text=No+Image';
    
    return (
      <div className='transform hover:scale-95 duration-200'>
        <div className="w-100">
          <img
            className="bg-cover rounded-2xl"
            src={imgSrc}
            alt={res?.name || "photu"}
          />
          <div className="flex justify-between px-5">
            <h1 className="font-bold text-xl mt-3">{res.name}</h1>
            <div className="flex items-center mt-3 ">
              <span>⭐</span>
              <span className="text-md">{res.rating}</span>
            </div>
          </div>
          <div className="flex justify-between px-5">
            <div className="flex gap-2 font-bold text-gray-500 mt-1">
              <h3>{res.location}</h3>
              <h3>{res.locality}</h3>
            </div>
            <h3 className="font-bold text-gray-500 mt-1">{res.costForTwo}</h3>
          </div>

          <div className="flex justify-between px-5 font-bold text-gray-500 mt-1">
            <span>{res.timings}</span>
            <span>{res.phoneNumbers}</span>
          </div>
          <span className="px-5 font-bold text-gray-500 mt-1">
            {res.reviews} reviews
          </span>
        </div>
      </div>
    );
}
