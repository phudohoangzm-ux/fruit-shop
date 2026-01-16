import { useState } from "react";
export default function Cart({}){
    const updateQuantity = (id, quantity) => {
setCarts(
carts.map((item) =>
item.id == id ? { ...item, quantity: quantity } : item
)
);
};
const removeCart = (id) => {
setCarts(carts.filter((item) => item.id !== id));
};
    return <>
    
    </>
}