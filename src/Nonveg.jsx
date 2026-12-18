
import React from "react";
import "./Nonveg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {

  const dispatch = useDispatch();

  const nonVegItems = [
    
    {
      id: 22,
      name: "Chicken Curry",
      price: 160,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 23,
      name: "Chicken 65",
      price: 150,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500"
    },
    {
      id: 24,
      name: "Tandoori Chicken",
      price: 220,
      quantity: "Half plate",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 25,
      name: "Chicken Fried Rice",
      price: 140,
      quantity: "1 plate",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      id: 26,
      name: "Chicken Noodles",
      price: 130,
      quantity: "1 plate",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500"
    },
    {
      id: 27,
      name: "Chicken Tikka",
      price: 180,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 28,
      name: "Chicken Lollipop",
      price: 170,
      quantity: "6 pieces",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    },
    {
      id: 29,
      name: "Mutton Biryani",
      price: 250,
      quantity: "1 plate",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
      id: 30,
      name: "Mutton Curry",
      price: 230,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500"
    },
    {
      id: 31,
      name: "Fish Fry",
      price: 160,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
      id: 32,
      name: "Fish Curry",
      price: 150,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
    },
    {
      id: 33,
      name: "Prawn Fry",
      price: 200,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 34,
      name: "Prawn Biryani",
      price: 240,
      quantity: "1 plate",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
      id: 35,
      name: "Egg Biryani",
      price: 140,
      quantity: "1 plate",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500"
    },
    {
      id: 36,
      name: "Egg Curry",
      price: 100,
      quantity: "2 eggs",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 37,
      name: "Chicken Shawarma",
      price: 120,
      quantity: "1 roll",
      image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500"
    },
    {
      id: 38,
      name: "Chicken Burger",
      price: 130,
      quantity: "1 piece",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500"
    },
    {
      id: 39,
      name: "Chicken Kebab",
      price: 180,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 40,
      name: "Chicken Manchurian",
      price: 160,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 41,
      name: "Butter Chicken",
      price: 220,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 42,
      name: "Chicken Korma",
      price: 190,
      quantity: "500 g",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500"
    },
    {
      id: 43,
      name: "Chicken Pakora",
      price: 120,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500"
    },
    {
      id: 44,
      name: "Chicken Seekh Kebab",
      price: 190,
      quantity: "6 pieces",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 45,
      name: "Chicken Pizza",
      price: 200,
      quantity: "1 medium",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
      id: 46,
      name: "Chicken Momos",
      price: 110,
      quantity: "6 pieces",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
    },
    {
      id: 47,
      name: "Fish Tikka",
      price: 190,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
      id: 48,
      name: "Chilli Chicken",
      price: 170,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 49,
      name: "Mutton Kebab",
      price: 240,
      quantity: "250 g",
      image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500"
    },
    {
      id: 50,
      name: "Chicken Roast",
      price: 210,
      quantity: "Half plate",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart successfully!`);
  };

  return (
    <div className="veg-container">

      <ToastContainer position="top-center" autoClose={3000} />

      <h2 className="page-title">🍗 Delicious Non-Veg Food</h2>

      <div className="veg-grid">

        {nonVegItems.map((item) => (
          <div className="veg-card" key={item.id}>

            <div className="veg-image">
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500";
                }}
              />

              <span className="fresh-badge">Fresh</span>
            </div>

            <div className="veg-details">

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="veg-footer">
                <h3>₹{item.price}</h3>

                <button onClick={() => handleAddToCart(item)}>
                  Add to Cart
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default NonVeg;
