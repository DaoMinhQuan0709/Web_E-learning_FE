// LAN 1
// import { useState } from "react";
// import "./FilterBar.scss";
// import { tabCourse } from "../../data/tabCourse"; // 👈 đổi tên import

// // import SearchBar from "../SearchBar";

// function FilterBar() {
//   const [activeTab, setActiveTab] = useState(tabCourse[0]); // 👈 dùng tabCourse thay vì tabs

//   return (
//     <div className="filter-bar">
//       <div className="filter-bar__tabs">
//         {tabCourse.map((tab) => (
//           <button
//             key={tab}
//             className={`filter-bar__tab ${activeTab === tab ? "filter-bar__tab--active" : ""
//               }`}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* <div className="filter-bar__search">
//         <SearchBar onSearch={(query) => console.log("Tìm kiếm:", query)} />
//       </div> */}
//     </div>
//   );
// }

// export default FilterBar;



// LAN 2
// import { useState } from "react";
// import "./FilterBar.scss";
// import { tabCourse } from "../../data/tabCourse"; // 👈 đổi tên import


// function FilterBar() {
//   const [activeTab, setActiveTab] = useState(tabCourse[0]); // 👈 dùng tabCourse thay vì tabs

//   return (
//     <div className="filter-bar">
//       <div className="filter-bar__tabs">
//         {tabCourse.map((tab, index) => (
//           <button
//             key={index}
//             className={`filter-bar__tab ${activeTab === tab ? "filter-bar__tab--active" : ""
//               }`}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* <div className="filter-bar__search">
//         <SearchBar onSearch={(query) => console.log("Tìm kiếm:", query)} />
//       </div> */}
//     </div>
//   );
// }

// export default FilterBar;







// LAN 3
// import { useState } from "react";
import "./FilterBar.scss";
import { tabCourse } from "../../data/tabCourse"; // 👈 đổi tên import


const FilterBar = ({activeTab, setActiveTab}) => {
  
  return (
    <div className="filter-bar">
      <div className="filter-bar__tabs">
        {tabCourse.map((tab, index) => (
          <button
            key={index}
            className={`filter-bar__tab ${activeTab === tab ? "filter-bar__tab--active" : ""
              }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
