import React, {useState} from 'react'
import searchIcon from '../assets/search-icon.png'
import PlacesToVisit from './PlacesToVisit'

// HINT: you'll also want state for budget (and maybe number of days) once
// this gets wired to the itinerary API — e.g. const [budget, setBudget] = useState('')

const HomeScreen = () => {

    const [destination, setDestination] = useState('')
    const [loading, setLoading] = useState(false)
    const [results, setresults] = useState(null)
    const [error, setError] = useState('')

    const handleSearch = () => {
      setLoading(true)
      //trigger serach APi to display results on travel plan
      fetch('/api/generate-itinerary', {
         method: 'POST',
         body: JSON.stringify({ destination}),
         headers: {
            'Content-Type': 'application/json'
         }
      })
      .then(response => response.json())
      .then(data => {
         setresults(data)
         setLoading(false)
      })
      .catch(error => {
         setError(error)
         setLoading(false)
      }  
      )
    }

  return (
    <div>
      <input className="form-control" placeholder="Enter destination" value={destination} onChange={(e) => setDestination(e.target.value)} />

      <button onClick={handleSearch}>
         <img src={searchIcon} alt="search icon" className="search-icon" />
      </button>

      {loading && (
         <img src={searchIcon} alt="search icon" className="search-icon" />
      )}
      <p>Searching...</p>


        {destination.trim() !== '' && (<PlacesToVisit />)}
    </div>
  )
}



export default HomeScreen
