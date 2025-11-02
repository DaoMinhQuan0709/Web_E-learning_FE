import "./CourseCard.scss";

const CourseCard = ({ course }) => {
  const { image, title, description, level, tag } = course;

  return (
    <div className="course-card">
      <img src={image} alt={title} className="course-card__image" />

      <div className="course-card__content">
        <h3 className="course-card__title">{title}</h3>
        <p className="course-card__description">{description}</p>

        <div className="course-card__info">
          <span className="course-card__level">{level}</span>
          <span className="course-card__tag">{tag}</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
