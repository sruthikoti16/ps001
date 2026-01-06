import React, { Component } from 'react';
import './App.css';
class App extends Component {
  constructor(){
    super();
    this.state = {data: {
      name: "Sruthi Koti",
      role: "Student",
      bio: "I am a motivated and curious learner who enjoys building skills in programming and technology. I am focused on improving myself through practice, learning, and consistent effort.",
      status: [{label: "posts", value: "50"},
        {label: "Followers", value: "2.5k"},
        {label: "Following", value: "45"}]
    }};
  }
  render() {
    const {data} = this.state;
    const BASEURL = import.meta.env.BASE_URL;
    return (
      <div className='app'>
        <div className='profile'>
          <img src={BASEURL+"user.png"} alt='' />
          <div className='info'>
            <legend className='name'>{data.name}</legend>
            <legend className='role'>{data.role}</legend>
            <legend className='bio'>{data.bio}</legend>
            <button className='follow'>Follow</button>
            <button className='message'>Message</button>
          </div>
        </div>
        <div className='status'>
          {data.status.map((d)=>(
            <div className= 'info'>
              <legend>{d.value}</legend>
              <legend>{d.label.toUpperCase()}</legend>
              </div>
          ))}
        </div>
      </div>
    );
  }
}

export default App;