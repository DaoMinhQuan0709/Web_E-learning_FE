// import React from "react";
import CourseCard from "../CourseCard";
import "./CourseList.scss";

const CourseList = ({ courses }) => {
  if (!courses || courses.length === 0) {
    return <p className="no-course">Không có khóa học nào phù hợp.</p>;
  }

  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseList;
