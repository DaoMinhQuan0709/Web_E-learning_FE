import { useState } from "react";
import "./SearchBar.scss";

function SearchBar({ placeholder = "Nhập nội dung tìm kiếm", onSearch }) {
  const [query, setQuery] = useState("");

  // Khi bấm nút hoặc Enter → kích hoạt tìm kiếm
  const handleSearch = () => {
    if (onSearch) {
      onSearch(query.trim()); // Gửi giá trị tìm kiếm lên component cha (Home)
    }
  };

  // Khi nhấn phím Enter → gọi hàm handleSearch
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-bar__input"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="search-bar__btn" onClick={handleSearch}>
        🔍
      </button>
    </div>
  );
}

export default SearchBar;
