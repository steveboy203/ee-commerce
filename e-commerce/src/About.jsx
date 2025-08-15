import React from 'react';

export default function About() {
  const products = [
    {
      name: 'T-Shirt',
      price: 25,
      img: 'https://www.printshop.co.ke/mara/compressx-nextgen/uploads/2024/01/branded-tshirts-t-shirt-printing-in-kenya-nairobi-printshop-nairobi-t-shirt-prices.jpg.avif',
    },
    {
      name: 'Slippers',
      price: 15,
      img: 'https://media.istockphoto.com/id/1390833944/photo/pair-of-blue-plastic-slippers-on-green-background.jpg?s=612x612&w=0&k=20&c=ebUrz6dYI7DEcFfR4EAzLhd4U2cu8RYztyZ9YQ8F-so=',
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
