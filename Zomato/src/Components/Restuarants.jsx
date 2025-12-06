import React from 'react'
import RestuarantsHeader from './RestuarantsHeader'
import restaurants from '../utility/data'
import Restcard from './Restcard'

export default function Restuarants() {
  
  return (
    <>  
      <RestuarantsHeader />
      <h1 className='font-bold text-gray-400 text-3xl ml-25 mb-10 mt-10'>Restaurants in Delhi NCR</h1>
      <div className="flex flex-wrap gap-10 justify-center mt-4">
      {
        restaurants.map((res)=> <Restcard key={res.id} res={res}/>)
      }
      </div>
    </>
  )
}
