import React from 'react'
import LabelPrice from './LabelPrice'
import QuantityContainer from './QuantityContainer'

const CartItems = ({id,label,price,quantity,changeQuantity}) => {
  return (
    <div style={{display:"flex",justifyContent:"space-between",margin:"10px"}}>
        <LabelPrice label={label} price={price}/>
        <QuantityContainer quantity={quantity} changeQuantity={changeQuantity} id={id}/>
    </div>
  )
}

export default CartItems