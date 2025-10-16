'use client';

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addProduct, updateProduct } from "../redux/Sliceproduct";

function Product() {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();
  
  // Initial product data with paths to images in public directory
  const initialProducts = [
    { id: 1, name: "Smart Watch", image: "/images/watch.png", count: 0, price: 299 },
    { id: 2, name: "Wireless Earbuds", image: "/images/airpods.png", count: 0, price: 149 },
    { id: 3, name: "Headphones", image: "/images/headphone.png", count: 0, price: 199 },
    { id: 4, name: "Digital Camera", image: "/images/camera.png", count: 0, price: 899 },
    { id: 5, name: "Tablet", image: "/images/tablet.png", count: 0, price: 499 },
    { id: 6, name: "External Hard Drive", image: "/images/externelharddrive.png", count: 0, price: 89 },
    { id: 7, name: "Mechanical Keyboard", image: "/images/mechanicalkeyboard.png", count: 0, price: 129 },
    { id: 8, name: "Monitor", image: "/images/monitor.png", count: 0, price: 299 },
    { id: 9, name: "Graphics Tablet", image: "/images/graphicstablet.png", count: 0, price: 199 },
    { id: 10, name: "USB-C Hub", image: "/images/usb-c-hub.png", count: 0, price: 59 }
  ];

  // Initialize products in Redux store if empty
  useEffect(() => {
    if (products.length === 0) {
      initialProducts.forEach((product) => {
        dispatch(addProduct(product));
      });
    }
  }, [dispatch, products.length]);

  const handleAdd = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      dispatch(updateProduct({ 
        id: productId, 
        updates: { count: product.count + 1 } 
      }));
    }
  };

  const handleRemove = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product && product.count > 0) {
      dispatch(updateProduct({ 
        id: productId, 
        updates: { count: product.count - 1 } 
      }));
    }
  };

  // Calculate total items in cart
  const cartCount = products.reduce((total, product) => total + product.count, 0);

  const handleRemoveAll = () => {
    products.forEach((product) => {
      if (product.count > 0) {
        dispatch(updateProduct({ 
          id: product.id, 
          updates: { count: 0 } 
        }));
      }
    });
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      {/* Store Header with Cart and Clear Button */}
      <div style={{
        position: "sticky",
        top: "0",
        backgroundColor: "#2980b9",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 1000,
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ color: "white", margin: 0 }}>🛍️ My Store</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <div style={{ position: "relative" }}>
            <span style={{ color: "white", fontSize: "18px" }}>🛒</span>
            {cartCount > 0 && (
              <div style={{
                position: "absolute",
                top: "-8px",
                right: "-8px",
                backgroundColor: "#e74c3c",
                color: "white",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: "bold",
                fontSize: "12px"
              }}>
                {cartCount}
              </div>
            )}
          </div>
          
          {cartCount > 0 && (
            <button
              onClick={handleRemoveAll}
              style={{
                padding: "6px 12px",
                background: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "bold"
              }}
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ textAlign: "center", paddingTop: "20px", paddingBottom: "40px" }}>
        <h1 style={{ color: "#2980b9" }}>Our Products</h1>
        <p style={{ fontSize: "16px", color: "#333" }}>Check out our amazing products!</p>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
          padding: "20px"
        }}>
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                textAlign: "center",
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                width: "220px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "10px",
                  objectFit: "cover"
                }}
              />
              <h3 style={{ marginTop: "10px", fontSize: "18px", color: "#2c3e50" }}>
                {product.name}
              </h3>
              <p style={{ fontSize: "16px", fontWeight: "bold", color: "#27ae60" }}>
                ${product.price}
              </p>
              <p>Count: {product.count}</p>
              <div>
                <button
                  onClick={() => handleAdd(product.id)}
                  style={{
                    marginRight: "5px",
                    padding: "8px 12px",
                    cursor: "pointer",
                    background: "#27ae60",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    fontSize: "14px"
                  }}
                >
                  Add
                </button>
                <button
                  onClick={() => handleRemove(product.id)}
                  style={{
                    padding: "8px 12px",
                    cursor: product.count === 0 ? "not-allowed" : "pointer",
                    background: "rgba(164, 30, 30, 1)",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    fontSize: "14px"
                  }}
                  disabled={product.count === 0}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Product;