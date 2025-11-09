import React,{useEffect,useState} from 'react';
import Footer from './Footer';
import FormValidation from './FormValidation';
import HookFormValidation from './HookFormValidation';
import FormikFormValidation from './FormikFormValidation';

import './App.css';

class Contact extends React.Component {
  constructor(props){
     super(props);

     this.state = {
         fields: {},
         errors: {}
     }
  }

  handleValidation(){
      let fields = this.state.fields;
      let errors = {};
      let formIsValid = true;

      //Name
      if(!fields["name"]){
         formIsValid = false;
         errors["name"] = "Name is requird";
      }

      if(typeof fields["name"] !== "undefined"){
         if(!fields["name"].match(/^[a-zA-Z]+$/)){
            formIsValid = false;
            errors["name"] = "Use Only letters";
         }        
      }
 
      //Email
      if(!fields["email"]){
         formIsValid = false;
         errors["email"] = "Email is required";
      }

      if(typeof fields["email"] !== "undefined"){
         let lastAtPos = fields["email"].lastIndexOf('@');
         let lastDotPos = fields["email"].lastIndexOf('.');

         if (!(lastAtPos < lastDotPos && lastAtPos > 0 && fields["email"].indexOf('@@') == -1 && lastDotPos > 2 && (fields["email"].length - lastDotPos) > 2)) {
            formIsValid = false;
            errors["email"] = "Email is not valid";
          }
     } 
     
     if(!fields["phone"]){
      formIsValid = false;
      errors["phone"] = "phone no. is required";
   }

     this.setState({errors: errors});
     return formIsValid;
 }
  
 contactSubmit(e){
      e.preventDefault();

      if(this.handleValidation()){
         alert("Form submitted");
      }else{
        //  alert("Form has errors.");
      }

  }

  handleChange(field, e){         
      let fields = this.state.fields;
      fields[field] = e.target.value;        
      this.setState({fields});
  }

  render(){
      return (
          <div>          
             <form name="contactform" className="contactform" onSubmit= {this.contactSubmit.bind(this)}>
                  <div className="col-md-12">
                    <fieldset>
                        <div className="form-group">
                         <input ref="name" type="text" className="form-control"  placeholder="Name" onChange={this.handleChange.bind(this, "name")} value={this.state.fields["name"]}/>
                         <span className="error">{this.state.errors["name"]}</span>
                         <br/>
                        </div>
                        <div className="form-group">
                       <input refs="email" type="text"  className="form-control"  placeholder="Email" onChange={this.handleChange.bind(this, "email")} value={this.state.fields["email"]}/>
                       <span className="error">{this.state.errors["email"]}</span>
                       <br/>
                       </div>
                       <div className="form-group">
                       <input refs="phone" type="text" className="form-control"  placeholder="Phone" onChange={this.handleChange.bind(this, "phone")} value={this.state.fields["phone"]}/>
                       <span className="error">{this.state.errors["phone"]}</span>
                       <br/>
                       </div>
                       <div className="form-group">
                       <textarea refs="address"  cols="10" rows="5" className="form-control"  placeholder="Address" onChange={this.handleChange.bind(this, "address")} value={this.state.fields["address"]}/>
                       <br/>
                       </div>
                       
                       <input type='submit' style={{background: "red",float:'right'}} className="btn btn-lg btn-primary" />
                   </fieldset>
                </div>
    
            </form>
            <br/>
            <FormValidation/>
            <br/>
            <br/>
            <HookFormValidation/>
            <br/>
            <br/>
            <FormikFormValidation/>
          </div>
    )
  }
}
export default Contact  