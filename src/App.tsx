import { useState } from 'react'
import './App.css'
import HomeScreen from './components/HomeScreen'
import PhotoDump from './components/PhotoDump'

function App() {

  return (
    <>
      {/* home screen : travel destination selection page */}
      <HomeScreen />

      {/* screen 2: best place to visit in the city cards page */}

      {/* screen 3: collective photo dump page */}
      <PhotoDump />

      {/* screen 4: travel itinerary page */}
    </>
  )
}

export default App
