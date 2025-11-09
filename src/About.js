import React,{useEffect,useState} from 'react';
import Footer from './Footer'
import './App.css';  
import Skeleton from '@yisheng90/react-loading';

// how to use list
const myList = ['Peter', 'Sachin', 'Kevin', 'Dhoni', 'Alisa'];   
const listItems = myList.map((myList)=>{   
    return <li>{myList}</li>;   
}); 

// eaxple of map
var numbers = [1, 2, 3, 4, 5];   
const total = numbers.map((number)=>{   
    return (number * 2);   
});   

class About extends React.Component {  


  render() {  
    return (
        
        <div className="App">
        <p>List example</p>
       {listItems}
       <p>Example of Map() - {total}</p>
        <Footer/>
        <br/> <br/> <br/> <br/>
        <h2>Loading Example</h2>
        {/* <Skeleton height={25} />
    <Skeleton height="25px" /> */}
    <Skeleton height="3rem" />
    <Skeleton height="3rem" />
    <Skeleton height="3rem" />
    <Skeleton height="3rem" />
    <Skeleton height="3rem" />
        </div>
    );
  }  
}  
export default About;  