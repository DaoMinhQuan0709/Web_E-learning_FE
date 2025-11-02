// TEST LAN 1
// import Navbar from "../../components/NavBar";
// import FilterBar from "../../components/FilterBar";
// import SearchBar from "../../components/SearchBar";
// import CourseCard from "../../components/CourseCard";
// import Footer from "../../components/Footer";

// function HomePage (){
//     return (
//         <>
//             <Navbar />
//             <FilterBar/>
//             <SearchBar/>
//             <CourseCard/>
//             <Footer/>
//         </>
//     );
// }

// export default HomePage;






// TEST LAN 2
// import { useState } from "react";

// import { tabCourse } from "../../data/tabCourse";
// import courses from "../../data/courses";

// import Navbar from "../../components/NavBar";
// import FilterBar from "../../components/FilterBar";
// import SearchBar from "../../components/SearchBar";
// import CourseList from "../../components/CourseList";
// import Footer from "../../components/Footer";

// const Home = () => {
//     const [activeTab, setActiveTab] = useState("Tất cả khóa học");

//     const filteredCourses =
//         activeTab === "Tất cả khóa học"
//             ? courses
//             : courses.filter((c) => c.tag === activeTab);

//     return (
//         <div>
//             <Navbar />
//             <FilterBar
//                 tabs={tabCourse}
//                 activeTab={activeTab}
//                 setActiveTab={setActiveTab}
//             />
//             <SearchBar />
//             <CourseList courses={filteredCourses} />
//             <Footer />
//         </div>
//     );
// };

// export default Home;








// TEST LAN 3
import { useState } from "react";

import courses from "../../data/courses";

import Navbar from "../../components/NavBar";
import FilterBar from "../../components/FilterBar";
import SearchBar from "../../components/SearchBar";
import CourseList from "../../components/CourseList";
import Footer from "../../components/Footer";

const Home = () => {
    const [activeTab, setActiveTab] = useState("Tất cả khóa học");
    const [searchQuery, setSearchQuery] = useState("");

    // useEffect(() => {
    //     if (activeTab === "Tất cả khóa học") {
    //         setFilteredCourses(courses);
    //     } else {
    //         const filtered = courses.filter(course => course.tag === activeTab);
    //         setFilteredCourses(filtered);
    //     }
    // }, [activeTab]);


    // Lọc theo tab
    const filteredByTab =
        activeTab === "Tất cả khóa học"
            ? courses
            : courses.filter((course) => course.tag === activeTab);

    // Lọc tiếp theo từ khóa (theo title)
    const filteredCourses = filteredByTab.filter((course) =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div>
            <Navbar />
            <FilterBar
                // tabCourse={tabCourse}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />
            <SearchBar
                placeholder="Nhập nội dung tìm kiếm..."
                onSearch={(query) => setSearchQuery(query)}
            />
            <CourseList courses={filteredCourses} />
            <Footer />
        </div>
    );
};

export default Home;
