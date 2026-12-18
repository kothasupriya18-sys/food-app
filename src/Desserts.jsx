import React from "react";
import "./Desserts.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Desserts() {

  const dispatch = useDispatch();

  const desserts = [
    {
      id: 41,
      name: "Chocolate Cake",
      price: 120,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 43,
      name: "Chocolate Brownie",
      price: 80,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
      id: 44,
      name: "Vanilla Ice Cream",
      price: 60,
      quantity: "1 cup",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
      id: 45,
      name: "Strawberry Cake",
      price: 150,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500"
    },
    {
      id: 46,
      name: "Donut",
      price: 50,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
    },
    {
      id: 47,
      name: "Cupcake",
      price: 45,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500"
    },
    {
      id: 48,
      name: "Cheesecake",
      price: 130,
      quantity: "1 slice",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
      id: 49,
      name: "Black Forest Cake",
      price: 140,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 50,
      name: "Ice Cream Sundae",
      price: 100,
      quantity: "1 cup",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500"
    },
    {
      id: 54,
      name: "Tiramisu",
      price: 160,
      quantity: "1 cup",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500"
    },
    {
      id: 55,
      name: "Waffles",
      price: 110,
      quantity: "2 pieces",
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500"
    },
    {
      id: 56,
      name: "Pancakes",
      price: 90,
      quantity: "2 pieces",
      image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
    },
    {
      id: 57,
      name: "Macarons",
      price: 120,
      quantity: "4 pieces",
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500"
    },
    {
      id: 58,
      name: "Pudding",
      price: 75,
      quantity: "1 cup",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    {
      id: 59,
      name: "Fruit Custard",
      price: 85,
      quantity: "1 cup",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500"
    },
    {
      id: 60,
      name: "Red Velvet Cake",
      price: 150,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500"
    }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="dessert-container">

      <ToastContainer position="top-center" />

      <h1>🧁 Delicious Desserts</h1>
      <p>Enjoy our tasty and delicious desserts!</p>

      <div className="dessert-grid">

        {desserts.map((item) => (
          <div className="dessert-card" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
            />

            <h3>{item.name}</h3>

            <p>{item.quantity}</p>

            <h3>₹{item.price}</h3>

            <button onClick={() => handleAddToCart(item)}>
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Desserts;