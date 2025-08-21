import React, {useState} from 'react'
import { assets, cityList } from '../assets/assets'

const Hero = () => {

    const [pickupLocation, setPickupLocation] = useState('')

  return (
    <div className='h-screen flex flex-col items-center justify-center gap-14'>  
        
        <h1 className='text-4xl md:text-5xl font-semibold'>Luxury cars on Rent</h1>

        <form action="">
            <div>
                <div className='flex flex-col items-start gap-2'>
                    <select required  value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} >
                        <option value="" disabled selected>Pickup location </option>
                        {cityList.map((city)=> <option key={city} value={city} >{city}</option> )}
                        <p className='px-1 text-sm text-gray-500'>{pickupLocation ? pickupLocation : 'please select location' }</p>
                    </select>
                </div>
                <div className='flex flex-col items-start gap-2'>
                    <label htmlFor='pickup-date'>Pick-up Date</label>
                    <input type="date" id="pickup-date" min={new Date().toISOString().split('T')[0]} className='text-sm text-gray-500' required />
                </div>
                <div className='flex flex-col items-start gap-2'>
                    <label htmlFor='return-date'>Return Date</label>
                    <input type="date" id="return-date"  className='text-sm text-gray-500' required />
                </div>
            </div>
                <button className='flex items-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary-dull rounded-full cursor-pointer'> 
                    <img src={assets.search_icon} alt="search" className='brightness-300'/>
                    Search
                </button>
        </form>

        <img src={assets.main_car} alt="car" />

        
    </div>
  )
}

export default Hero