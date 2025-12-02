import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar';
import React, { Component } from 'react'
import News from './News';

export default class App extends Component {
  render() {
    return (
      <div>
      <Navbar/>
      <News pageSize={6} country="in"/>
      
      </div>
    )
  }
}
