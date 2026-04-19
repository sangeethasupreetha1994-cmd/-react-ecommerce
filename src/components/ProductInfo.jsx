import Rating from "./Rating";
import Button from "./Button";
import { useState } from "react";

export default function ProductInfo({ product }) {

  const [selectedImg, setSelectedImg] = useState(product.image);

  return (
    <div className="product-info">

      <h2>{product.title}</h2>
      <p>{product.description}</p>

      <h3>${product.price}</h3>

      <Rating rate={product.rating.rate} count={product.rating.count} />

      {/* 🔥 COLOR / VARIANTS */}
      <div className="variants">
        <img src={product.image} onClick={() => setSelectedImg(product.image)} />
        <img src={product.image} onClick={() => setSelectedImg(product.image)} />
        <img src={product.image} onClick={() => setSelectedImg(product.image)} />
        <img src={product.image} onClick={() => setSelectedImg(product.image)} />
      </div>

      {/* SIZE */}
      <div className="sizes">
        <button>40</button>
        <button>41</button>
        <button>42</button>
        <button>43</button>
      </div>

      <Button text="Add to Cart" />

    </div>
  );
}