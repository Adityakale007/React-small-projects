import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { useForm } from "react-hook-form";

function App() {


   const { 
    register, 
    handleSubmit, 
    watch, 
    formState: { errors , isSubmitting } } 
    = useForm();



    async function onSubmit(data){
      //API call ko simulate krte hai
      await new Promise((resolve) => setTimeout(resolve,5000));

      console.log("SUBMITTING THE FORM" , data);
    }
    //will submit form after 5 second



  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>First Name: </label>
        <input className={errors.firstName ? 'input_error' : ""} type="text" 
              {...register("firstName" , 
              { 
                required: true , 
                minLength: {value: 3 , message: "MINIMIUM LENGTH IS 3"} , 
                maxLength: {value: 6 , message: "MINIMIUM LENGTH IS 6"},
              })} />
              {errors.firstName && <p className='error_message'>{errors.firstName.message}</p>}
      </div>
      <br />
      <div>
        <label>Middle Name: </label>
        <input className={errors.middleName ? "input_error" : ""} type="text" {...register("middleName" , 
                              {
                                pattern: 
                                {
                                  value: /^[A-Za-z]+$/i , 
                                  message: "MIDDLE Name is not as per rules"
                                }
                              })} />
                              {errors.middleName && <p className='error_message'>{errors.middleName.message}</p>}
      </div>
      <br />
      <div>
        <label>Last Name: </label>
        <input type="text" {...register("lastName")} />
      </div>
      <br />
      <br />

      
      <input type="submit" disabled={isSubmitting}
              value={isSubmitting ? "SUBMITTING" : "SUBMIT"} />
    </form>
  )
}

export default App
