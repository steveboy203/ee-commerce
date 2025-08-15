import React from 'react';

export default function Home() {
  const products = [
    {
      name: 'Wristwatch',
      price: 50,
      img: 'https://ng.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/09/0097491/1.jpg?8653',
    },
    {
      name: 'Shoe',
      price: 80,
      img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      name: 'Cap',
      price: 20,
      img: 'https://hazken.com/assets/images/bg/face-cap.jpg',
    },
  ];

  return (
    <div className="container">
      {products.map((item, i) => (
        <div key={i} className="card">
          <img src={item.img} alt={item.name} />
          <h3>{item.name}</h3>
          <p>${item.price}</p>
        </div>
      ))}
    </div>
  );
}
