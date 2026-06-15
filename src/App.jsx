import { useEffect, useState } from 'react'
import icon from './dice.png'
import './App.css'

function App() {
  const [activity, setActivity] = useState("");
  const [type, setType] = useState("");
  const [participants, setParticipants] = useState("");

  useEffect(() => {
    getActivity()
  }, [])

  const getActivity = async () => {
    const response = await fetch(`https://bored.api.lewagon.com/api/activity/`);
    const data = await response.json();
    setActivity(data.activity)
    setType(data.type)
    setParticipants(data.participants)
  }

  return (
    <div className='container'>
      <h1>What Should You Do Today?</h1>
      <h2>Can't decide? Let fate choose your next activity</h2>

      <button onClick={getActivity}>
        <img src={icon} alt="icon" className='icon' />
      </button>

      <div className="activity-card">
        <h2>{activity}</h2>
      </div>

      <div className="details">
        <span>🎯: {type}</span>
        <span>👥: {participants}</span>
      </div>

    </div>
  )
}

export default App
