import React, { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://products-1-2k5r.onrender.com/api/products")
      .then((res) => res.json())
      .then((data) => {
        // Extra products add
        const extraProducts = [
          {
            id: 101,
            title: "Laptop",
            price: 55000,
            image:
              "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
          },
          {
            id: 102,
            title: "Mobile Phone",
            price: 25000,
            image:
              "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
          },
          {
            id: 103,
            title: "Gaming Mouse",
            price: 1200,
            image:
              "https://images.unsplash.com/photo-1527814050087-3793815479db",
          },
          {
            id: 104,
            title: "Keyboard",
            price: 1800,
            image:
              "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae",
          },
          {
            id: 105,
            title: "Bluetooth Speaker",
            price: 2200,
            image:
              "https://images.unsplash.com/photo-1589003077984-894e133dabab",
          },
          {
            id: 106,
            title: "Smart TV",
            price: 40000,
            image:
              "https://images.unsplash.com/photo-1593784991095-a205069470b6",
          },
          {
            id: 107,
            title: "AirPods",
            price: 3500,
            image:
              "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46",
          },
          {
            id: 108,
            title: "Backpack",
            price: 1500,
            image:
              "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
          },
          {
            id: 109,
            title: "Sunglasses",
            price: 999,
            image:
              "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
          },
          {
            id: 110,
            title: "Camera",
            price: 65000,
            image:
              "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
          },
          {
            id: 111,
            title: "Shoes",
            price: 2999,
            image:
              "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
          },
          {
            id: 112,
            title: "Watch",
            price: 1999,
            image:
              "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
          },
          {
            id: 113,
            title: "Tablet",
            price: 18000,
            image:
              "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0",
          },
          {
            id: 114,
            title: "Printer",
            price: 8500,
            image:
              "https://images.unsplash.com/photo-1612810806563-4cb8265db55f",
          },
          {
            id: 115,
            title: "Office Chair",
            price: 7000,
            image:
              "https://images.unsplash.com/photo-1505843490701-5be5d6f19d91",
          },
        ];

        setProducts([...data, ...extraProducts]);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Products Page</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              width: "250px",
              border: "1px solid gray",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              background: "white",
              boxShadow: "0 0 10px lightgray",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
              }}
            />

            <h3>{item.title}</h3>

            <p>₹ {item.price}</p>

            <button
              style={{
                background: "orange",
                border: "none",
                padding: "10px",
                color: "white",
                width: "100%",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;