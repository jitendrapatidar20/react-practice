import React, { Component } from 'react';
import Calculator from './calculater/Calculator';


class MyCalculater extends Component {
    render() {
        return (
            <React.StrictMode>
            <Calculator />
          </React.StrictMode>
        );
    }
}
export default MyCalculater;