import React from 'react'
import { assets } from '../assets/assets'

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
                    <input type="date" id="pickup-date" required />
                </div>
            </div>
        </form>

        <img src={assets.main_car} alt="car" />
    </div>
  )
}

export default Hero