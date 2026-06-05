function ProductModal({ product, onClose, onAddToCart }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <div className="modal-body">
          <img src={product.image} alt={product.title} />

          <div className="modal-detail">
            <span className="category-badge">{product.category}</span>

            <h2>{product.title}</h2>

            <p className="modal-price">${product.price}</p>

            <p className="modal-rating">
              ⭐ {product.rating?.rate} dari {product.rating?.count} review
            </p>

            <p className="description">{product.description}</p>

            <button className="cart-btn modal-cart" onClick={() => onAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
