import React from 'react'

export const InputField = ({value, onChange, onSubmit}) => { // destructuring
  return (
    <div>
        <p>fgdsjxklf</p>
        <input type='text' placeholder='item...' value={value} onChange={onChange}/>
        <button onClick={onSubmit}> + </button>
    </div>
  )
}

