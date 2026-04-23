import React from 'react'

const Test = ({titulo, nombre}) => {
  return (
    <div className='border'>
        <p>{titulo}</p>
        <p>{nombre}</p>
    </div>
  )
}

export default Test