import React,{useEffect,useState} from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';


const HookFormValidation = () => {
   
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const onSubmit = data => console.log(data);

  console.log(watch("example")); // watch input value by passing the name of it
  
  return (
    <>
     <div className="col-md-12">
     <h2>React Hook Form Validation</h2>
     <fieldset>
     <form onSubmit={handleSubmit(onSubmit)}>
     <div className="form-group">
     <input className="form-control" placeholder='Enter Name' {...register("name", { required: true })} />
     {errors.name && <span className='error'>This field is required</span>}
     <br/>
     </div>
     <div className="form-group">
     <input className="form-control" placeholder='Enter Email' {...register("email", { required: true })} />
     {errors.email && <span className='error'>This field is required</span>}
     <br/>
     </div>
     
     <input type="submit" style={{background: "blue"}} className="btn btn-lg btn-primary" />
   </form>
   </fieldset>
   </div>
   </>
  );
  
};

export default HookFormValidation;