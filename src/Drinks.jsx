
import React from "react";
import "./Drinks.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Drinks() {

  const dispatch = useDispatch();

  const drinks = [
    {
      id: 61,
      name: "Orange Juice",
      price: 60,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
      id: 62,
      name: "Apple Juice",
      price: 70,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=500"
    },
    {
      id: 65,
      name: "Watermelon Juice",
      price: 55,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500"
    },
    {
      id: 66,
      name: "Pineapple Juice",
      price: 65,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500"
    },
    {
      id: 67,
      name: "Strawberry Milkshake",
      price: 90,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
      id: 68,
      name: "Chocolate Milkshake",
      price: 100,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500"
    },
    {
      id: 69,
      name: "Vanilla Milkshake",
      price: 85,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
      id: 70,
      name: "Cold Coffee",
      price: 80,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
      id: 72,
      name: "Pomegranate Juice",
      price: 75,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500"
    },
    {
      id: 73,
      name: "Grape Juice",
      price: 60,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500"
    },
    {
      id: 74,
      name: "Lassi",
      price: 50,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500"
    },
    {
      id: 75,
      name: "Buttermilk",
      price: 30,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500"
    },
    {
      id: 76,
      name: "Iced Tea",
      price: 60,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500"
    },
    {
      id: 77,
      name: "Green Tea",
      price: 40,
      quantity: "1 cup",
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500"
    },
    {
      id: 78,
      name: "Cold Chocolate",
      price: 95,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500"
    },
    {
      id: 79,
      name: "Banana Shake",
      price: 70,
      quantity: "300 ml",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
      id: 80,
      name: "Mixed Fruit Juice",
      price: 85,
      quantity: "500 ml",
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="drinks-container">

      <ToastContainer position="top-center" />

      <h1>🥤 Fresh Drinks</h1>
      <p>Enjoy our tasty and refreshing drinks!</p>

      <div className="drinks-grid">

        {drinks.map((item) => (
          <div className="drinks-card" key={item.id}>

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

export default Drinks;
