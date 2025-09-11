import React from 'react'
import Title from '../../components/owner/Title'
import { assets } from '../../assets/assets'

const AddCar = () => {

  const currency = import.meta.env.VITE_CURRENCY;

  const [image, setImage] = useState(null)
  const [car,  setCar] = useState({
    brand: '',
    model: '',
    year: 0,
    pricePerDay: 0,
    category: '',
    seatingCapacity: 0,
    transmission: '',
    location: '',
    fuelType: '',
    description: '',
  })

  const onSubmitHandler = (e) => {
    e.preventDefault()
    // handle form submission
  }

  return (
    <div className='px-4 py-10 md:px-10 flex-1'>
      <Title title='Add New Car' subTitle='Fill in the form below to add a new car to your rental fleet.'/>

      <form onSubmit={onSubmitHandler} className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>
        {/* car image */}
        <div className='flex w-full gap-2 items-center'>
          <label htmlFor="car-image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="" className='h-14 rounded cursor-pointer'/>
            <input type="file" id='car-image' accept='image/*' hidden onChange={e=>setImage(e.target.files[0])}/>
          </label>
          <p className='text-sm text-gray-500'>Upload car image</p>
        </div>

        {/* car brand and model */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='flex flex-col w-full'>
            <label htmlFor="brand" className='mb-1'>Brand</label>
            <input type="text" id='brand' className='border border-borderColor rounded-md px-3 py-2 outline-none' 
            value={car.brand} placeholder='e.g BMW, Mercedes, Audi...'
            onChange={e=>setCar({...car, brand: e.target.value})} required/>
          </div>
          <div className='flex flex-col w-full'>
            <label htmlFor="model" className='mb-1'>Model</label>
            <input type="text" id='model' className='border border-borderColor rounded-md px-3 py-2 outline-none' 
            value={car.model} placeholder='e.g X5, C300, GLE450...'
            onChange={e=>setCar({...car, model: e.target.value})} required/>
          </div>
        </div>

        {/* year, price per day and category */}
         <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
            <div className='flex flex-col w-full'>
              <label htmlFor="year" className='mb-1'>Year</label>
              <input type="number" id='year' className='border border-borderColor rounded-md px-3 py-2 outline-none' 
              value={car.year} placeholder='2025'
              onChange={e=> setCar({...car, year: e.target.value})} required/>
            </div>
            <div className='flex flex-col w-full'>
              <label htmlFor="price" className='mb-1'>Daily Price ({currency})</label>
              <input type="number" id='price' className='border border-borderColor rounded-md px-3 py-2 outline-none' 
              value={car.pricePerDay} placeholder='100'
              onChange={e=> setCar({...car, pricePerDay: e.target.value})} required/>
            </div>
            <div className='flex flex-col w-full'>
              <label htmlFor="price" className='mb-1'>Category</label>
              <select onChange={e=> setCar({...car, category: e.target.value})} value={car.category} id="category" className='border border-borderColor rounded-md px-3 py-2 mt-1 outline-none' required>
                <option value="">Select category</option>
                <option value="suv">SUV</option>
                <option value="sedan">Sedan</option>
                <option value="hatchback">Hatchback</option>
              </select>
            </div>
         </div>
          {/* seating capacity, transmission and fuel type */}
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
            <div className='flex flex-col w-full'>
              <label htmlFor="transmission" className='mb-1'>Transmision</label>
              <select onChange={e=> setCar({...car, transmission: e.target.value})} value={car.transmission} id="transmission" className='border border-borderColor rounded-md px-3 py-2 mt-1 outline-none' required>
                <option value="">Select a transmission</option>
                <option value="automatic">Automatic</option>
                <option value="manual">Manual</option>
                <option value="semi-automatic">Semi-Automatic</option>
              </select>
            </div>
            <div className='flex flex-col w-full'>
              <label htmlFor="fuelType" className='mb-1'>Fuel Type</label>
              <select onChange={e=> setCar({...car, fuelType: e.target.value})} value={car.fuelType} id="fuelType" className='border border-borderColor rounded-md px-3 py-2 mt-1 outline-none' required>
                <option value="">Select a fuel type</option>
                <option value="gas">Gas</option>
                <option value="diesel">Diesel</option>
                <option value="petrol">Petrol</option>
                <option value="electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
              <div className='flex flex-col w-full'>
              <label htmlFor="seatingCapacity" className='mb-1'>Seating Capacity</label>
              <input type="number" id='seatingCapacity' className='border border-borderColor rounded-md px-3 py-2 outline-none' 
              value={car.seatingCapacity} placeholder='4'
              onChange={e=> setCar({...car, seatingCapacity: e.target.value})} required/>
            </div>
          </div>

          {/* car location */}
          <div className='flex flex-col w-full'>
            <label htmlFor="location" className='mb-1'>Location</label>
              <select onChange={e=> setCar({...car, location: e.target.value})} value={car.location} id="location" className='border border-borderColor rounded-md px-3 py-2 mt-1 outline-none' required>
                <option value="">Select your location</option>
                <option value="victoria-island">Victoria Island</option>
                <option value="lekki">Lekki</option>
                <option value="Ikeja">Ikeja</option>
                <option value="Abuja">Abuja</option>
              </select>
          </div>
          {/* car description */}
            <div className='flex flex-col w-full'>
              <label htmlFor="description" className='mb-1'>Description</label>
              <textarea rows={5} id='description' className='border border-borderColor rounded-md px-3 py-2 outline-none' 
              value={car.description} placeholder='e.g A well maintained car with low mileage...'
              onChange={e=> setCar({...car, description: e.target.value})} required></textarea>
            </div>

            <button className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer' type='submit'>
              <img src={assets.tick_icon} alt="" />
              List Your Car
            </button>
      </form>
    </div>
  )
}

export default AddCar