function ProductFilter({ categories, selectedCategory, searchTerm, sortOrder, minPrice, maxPrice, minRating, setSearchTerm, setSortOrder, setMinPrice, setMaxPrice, setMinRating, setCurrentPage, onCategoryChange, onResetFilter }) {
  return (
    <section className="filter-section">
      <input
        type="text"
        placeholder="Cari produk berdasarkan judul..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />

      <select value={selectedCategory} onChange={(e) => onCategoryChange(e.target.value)}>
        <option value="all">Semua Kategori</option>
        {categories.map((category) => (
          <option value={category} key={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={sortOrder}
        onChange={(e) => {
          setSortOrder(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="">Urutkan Harga</option>
        <option value="low-high">Termurah ke Termahal</option>
        <option value="high-low">Termahal ke Termurah</option>
      </select>

      <input
        type="number"
        placeholder="Harga Min"
        value={minPrice}
        onChange={(e) => {
          setMinPrice(e.target.value);
          setCurrentPage(1);
        }}
      />

      <input
        type="number"
        placeholder="Harga Max"
        value={maxPrice}
        onChange={(e) => {
          setMaxPrice(e.target.value);
          setCurrentPage(1);
        }}
      />

      <select
        value={minRating}
        onChange={(e) => {
          setMinRating(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="">Minimal Rating</option>
        <option value="1">1 Bintang</option>
        <option value="2">2 Bintang</option>
        <option value="3">3 Bintang</option>
        <option value="4">4 Bintang</option>
      </select>

      <button className="reset-btn" onClick={onResetFilter}>
        Reset Filter
      </button>
    </section>
  );
}

export default ProductFilter;
