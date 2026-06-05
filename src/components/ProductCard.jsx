function ProductCard({ product, onDetail, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image-box" onClick={() => onDetail(product)}>
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <span className="category-badge">{product.category}</span>

        <h3 onClick={() => onDetail(product)}>{product.title}</h3>

        <p className="price">${product.price}</p>

        <div className="rating">
          <span>⭐ {product.rating?.rate}</span>
          <span>({product.rating?.count} reviews)</span>
        </div>

        <div className="card-actions">
          <button onClick={() => onDetail(product)}>Detail</button>

          <button className="cart-btn" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
