import { Component, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

class App extends Component{
  constructor(props){
super(props);
this.state={
  count:0
}
  }

  handleIncrement=()=>{
    this.setState({count:this.state.count+1});
  }

  handleDecrement=()=>{
    this.setState({count:this.state.count-1});
  }


  



render(){

  return (
    <>
      <h1>Counter App</h1>
      <div className='result'>
        Count: {this.state.count}
      </div>
      <div className='buttons'>
        <button onClick={this.handleIncrement}>Increment</button><button onClick={this.handleDecrement}>Decrement</button>
      </div>
    </>
  )
}
}
export default App
