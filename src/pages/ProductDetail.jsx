import { useEffect, useState } from "react";
import ProductInfo from "../components/ProductInfo";
import ProductImage from "../components/ProductImage";

export default function ProductDetail() {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/1")
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, []);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="product-wrapper">

      {/* LEFT */}
      <div className="image-section">
        <div className="thumbnails">
          <ProductImage src={product.image} />
          <ProductImage src={product.image} />
          <ProductImage src={product.image} />
        </div>

        <div className="main-image">
          <ProductImage src={product.image} />
        </div>
      </div>

      {/* RIGHT */}
      <ProductInfo product={product} />

    </div>
  );
}