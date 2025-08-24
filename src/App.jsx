import { useState } from 'react'
import bg from './assets/bg.png'
import Weather from './components/Weather'

export default function App() {
  return (
    <div
       className="min-h-screen w-screen overflow-x-hidden bg-no-repeat bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <Weather />
    </div>
  );
}

