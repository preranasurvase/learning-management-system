
import { Link } from "react-router-dom";

function CourseCard({ course }) {
    return (
        <div className="course-card">
            <h3>{course.title}</h3>

            <p>{course.description}</p>

            <p><strong>Instructor:</strong> {course.instructor}</p>

            <p><strong>Duration:</strong> {course.durationHours} hours</p>

            <p><strong>Price:</strong> ₹{course.price}</p>

            <Link to={`/courses/${course.id}`} className="view-button">
                View Details
            </Link>
        </div>
    );
}

export default CourseCard;
