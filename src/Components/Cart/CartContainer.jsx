import React, { useState } from 'react'
import CartItems from './CartItems';
import Total from './Total';

const cartItem = [{id:1, label:"Chicken Rice",price:70,quantity:1},
    {id:2, label:"Gobi",price:30,quantity:1},
    {id:3, label:"Chicken Curry",price:100,quantity:1},
    {id:4, label:"Veg Biriyani",price:120,quantity:1},
    {id:5, label:"Ice Cream",price:50,quantity:1},
    {id:6, label:"Coco Cola",price:20,quantity:1}
]

const CartContainer = () => {
   const [cart,setCart] = useState(cartItem);

   //this is total price logic using reduce for single value
   const totalPrice = cart.reduce(function(bag,item){
       return (
        bag + (item.price * item .quantity)
       )
   },0);

   //function for Quantity -- this is access to parent to children in only function way
   const changeQuantity = (id,value) => {
    let updateCart = cart.map((item) => {
        let newQuantity = item.quantity + value;
        newQuantity = newQuantity > 0 ? newQuantity : 0
       return item.id === id ? {...item,quantity:newQuantity} : item;
    });
    setCart(updateCart);
   }

   
  return (
    <div style={{width:"50%",border:"1px solid black"}}>
        {cart.map((item) => {
          return <CartItems key={item.id} {...item} changeQuantity={changeQuantity}/>
        }
        )}
        <Total totalPrice={totalPrice}/>
    </div>
  )
}

export default CartContainer