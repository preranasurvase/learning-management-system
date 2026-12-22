

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCourseById, enrollStudent } from "../services/api";

function CourseDetails() {
    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [studentId, setStudentId] = useState("");
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await getCourseById(id);
                setCourse(response.data);
            } catch (err) {
                setError("Unable to load course details.");
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id]);

    const handleEnrollment = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!studentId || Number(studentId) <= 0) {
            setError("Please enter a valid Student ID.");
            return;
        }

        try {
            setEnrolling(true);

            await enrollStudent(Number(studentId), Number(id));

            setSuccess("Congratulations! You have successfully enrolled in this course.");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Enrollment failed. Please try again."
            );
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) {
        return (
            <div className="container text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3">Loading course details...</p>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error || "Course not found."}
                </div>
                <Link to="/" className="btn btn-primary">
                    Back to Courses
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-light min-vh-100 py-5">
            <div className="container">

                <Link to="/" className="btn btn-outline-primary mb-4">
                    ← Back to Courses
                </Link>

                <div className="row g-4">

                    {/* Course Information */}
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body p-4 p-md-5">

                                <span className="badge bg-primary mb-3">
                                    Professional Course
                                </span>

                                <h1 className="fw-bold mb-3">
                                    {course.title}
                                </h1>

                                <p className="text-secondary fs-5 mb-4">
                                    {course.description}
                                </p>

                                <hr />

                                <h5 className="fw-bold mb-3">
                                    Course Information
                                </h5>

                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="bg-light rounded p-3">
                                            <small className="text-secondary">
                                                Instructor
                                            </small>
                                            <h6 className="fw-bold mt-2 mb-0">
                                                {course.instructor}
                                            </h6>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="bg-light rounded p-3">
                                            <small className="text-secondary">
                                                Duration
                                            </small>
                                            <h6 className="fw-bold mt-2 mb-0">
                                                {course.durationHours} Hours
                                            </h6>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Enrollment Card */}
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm">
                            <div className="card-body p-4">

                                <h4 className="fw-bold">
                                    Enroll in Course
                                </h4>

                                <p className="text-secondary">
                                    Start learning and improve your skills.
                                </p>

                                <h2 className="text-primary fw-bold my-4">
                                    ₹{course.price}
                                </h2>

                                <hr />

                                <form onSubmit={handleEnrollment}>
                                    <label className="form-label fw-semibold">
                                        Student ID
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control mb-3"
                                        placeholder="Enter your Student ID"
                                        value={studentId}
                                        onChange={(e) => setStudentId(e.target.value)}
                                        min="1"
                                        required
                                    />

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-lg w-100"
                                        disabled={enrolling}
                                    >
                                        {enrolling ? "Enrolling..." : "Enroll Now"}
                                    </button>
                                </form>

                                {success && (
                                    <div className="alert alert-success mt-3">
                                        {success}
                                    </div>
                                )}

                                {error && (
                                    <div className="alert alert-danger mt-3">
                                        {error}
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default CourseDetails;
