import { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
};

const ProductList = () => {
     //khởi tạo hook 
  const [products, setProducts] = useState<Product[]> ([]);
  const [sortedProducts, setSortedProducts] = useState<Product[]> ([]);
  const [sortType, setSortType] = useState<string>("default");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100").then((res) => res.json()).then((data) => {
        setProducts(data.products);
        setSortedProducts(data.products);
      });
  }, []);

  // Hàm sắp xếp
  const handleSort = (type: string) => {
    setSortType(type);
    let sorted = [...products];

    if (type === "low-to-high") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (type === "high-to-low") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (type === "discount") {
      sorted.sort((a, b) => b.discountPercentage - a.discountPercentage);
    } else {
      sorted = products; 
    }

    setSortedProducts(sorted);
    setCurrentPage(1); // reset về trang 1
  };

  // Tính toán phân trang
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sản phẩm</h2>

      {/* Dropdown sắp xếp */}
      <select
        value={sortType}
        onChange={(e) => handleSort(e.target.value)}
        style={{ marginBottom: "15px", padding: "5px" }}
      >
        <option value="default">Mặc định</option>
        <option value="low-to-high">Giá thấp đến cao</option>
        <option value="high-to-low">Giá cao đến thấp</option>
        <option value="discount">Giảm giá nhiều</option>
      </select>

      {/* Danh sách sản phẩm */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "15px" }}>
        {currentProducts.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
            <img src={p.thumbnail} alt={p.title} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
            <h4>{p.title}</h4>
            <p>Giá: ${p.price}</p>
            <p>Giảm giá: {p.discountPercentage}%</p>
          </div>
        ))}
      </div>

      {/* Phân trang */}
      <div style={{ marginTop: "20px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            style={{
              margin: "0 5px",
              padding: "5px 10px",
              backgroundColor: currentPage === i + 1 ? "lightblue" : "white"
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
