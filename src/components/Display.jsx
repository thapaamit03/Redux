import React from 'react'
import { useSelector } from 'react-redux'

function Display() {
    const counter=useSelector((store)=>store.counter)
  return (
    <div className='text-center p-10'>
      Counter value :{counter}
    </div>
  )
}

export default Display
