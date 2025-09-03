import React, { useEffect, useState} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyCarData } from '../assets/assets';
import Loader from '../components/Loader';

const CarDetails = () => {

  const {id} = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const currency = import.meta.env.VITE_CURRENCY;

  handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking Successful!");
    navigate("/");
  }


  useEffect(() => {
    setCar(dummyCarData.find(car => car._id === id))
  }, [id]) 

  return car ? (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
      <button className='flex items-center gap-2 text-gray-500 mb-6 cursor-pointer' onClick={() => navigate(-1)}>
        <img src={assets.arrow_icon} alt="arrow icon" className='rotate-100 opacity-65' />
        Back to all cars
      </button>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>
        {/* car image and details - left */}
        <div className='lg:col-span-2 '>
          <img src={car.image} alt="" className=''/>
          <div className='space-y-6'>
            <div>
              <h1 className='text-3xl font-bold'>{car.brand} {car.model}</h1>
              <p className='text-gray-500 text-lg'>{car.category} {car.year}</p>
            </div>
            <hr className='border-borderColor my-6' />

            <div className=''>
              {[
                {icon: assets.users_icon, text:`${car.seating_capacity} Seats`},
                {icon: assets.fuel_icon, text: car.fuel_type},
                {icon: assets.car_icon, text: car.transmission},
                {icon: assets.location_icon, text: car.location},
              ].map(({icon, text}) => (
                <div key={text} className='flex flex-col items-center bg-light p-4 rounded-lg'>
                  <img src={icon} alt="" className='h-5 mb-2'/>
                  {text}
                </div>
              ))}
            </div>
            {/* description */}
            <div>
              <h1 className='text-xl font-medium mb-3'>Description</h1>
              <p className='text-gray-500'>{car.description}</p>
            </div>
            {/* Features */}
            <div className=''>
              <h1></h1>
              <ul>
                {
                  ["360 Camera", "Bluetooth", "Backup Sensor", "Cruise Control", "Keyless Entry", "Heated Seats"].map((feature) => (
                    <li key={feature} className='flex items-center text-gray-500 '>
                      <img src={assets.check_icon} alt="check icon" className='h-4 mr-2'/>
                      {feature}
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>
        </div>
        
        {/* booking forom - right */}
        <form action="" onSubmit={handleSubmit} className='shadow-lg h-max sticky top-18 rounded-xl p-6 space-y-6 text-gray-500'>
          <p className='flex items-center text-2xl text-gray-800 font-semibold'>
                {currency} {car.pricePerDay}<span className=' text-base font-normal text-gray-400'>per day</span>
          </p>
          <hr className='border-borderColor my-6'/>
          <div className='flex flex-col gap-2'>
            <label htmlFor="pickup-date">Pickup Date</label>
            <input type="date" id='pickup-date' className='border border-borderColor rounded-lg py-2 px-3' required min={new Date().toISOString().split('T')[0]}/>
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor="return-date">Return Date</label>
            <input type="date" id='return-date' className='border border-borderColor rounded-lg py-2 px-3' required />
          </div>

          <button type='submit' className='w-full bg-primary hover:bg-primary-dull text-white font-medium py-3 rounded-xl transition-all cursor-pointer'>Book Now</button>

          <p className='text-sm text-center'>No credit card required to reserve</p>

        </form>
      </div>

    </div>
  ) : <Loader />
}

export default CarDetails