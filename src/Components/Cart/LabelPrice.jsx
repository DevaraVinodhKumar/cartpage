import React from 'react'

const LabelPrice = ({label,price}) => {
  return (
    <div style={{display:"flex",gap:"20px"}}>
      <p>{label}</p>
      <p>INR: {price}</p>
    </div>
  )
}

export default LabelPrice