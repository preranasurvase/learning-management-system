
import { useState } from "react";
import { getMyEnrollments, unenrollStudent } from "../services/api";
import { Link } from "react-router-dom";

function MyEnrollments() {
    const [studentId, setStudentId] = useState("1");
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [searched, setSearched] = useState(false);
    const [unenrollingId, setUnenrollingId] = useState(null);

    const handleSearch = async (event) => {
        event.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");
        setEnrollments([]);
        setSearched(true);

        try {
            const response = await getMyEnrollments(Number(studentId));
            setEnrollments(response.data);
        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Unable to load enrollments."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleUnenroll = async (courseId) => {
        const confirmed = window.confirm(
            "Are you sure you want to unenroll from this course?"
        );

        if (!confirmed) return;

        try {
            setUnenrollingId(courseId);
            setError("");
            setSuccess("");

            await unenrollStudent(Number(studentId), courseId);

            setEnrollments((previous) =>
                previous.filter(
                    (enrollment) => enrollment.course.id !== courseId
                )
            );

            setSuccess("Successfully unenrolled from the course.");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Unable to unenroll. Please try again."
            );
        } finally {
            setUnenrollingId(null);
        }
    };

    return (
        <div className="bg-light min-vh-100 py-5">
            <div className="container">

                <div className="mb-4">
                    <h1 className="fw-bold">My Learning Dashboard</h1>
                    <p className="text-secondary">
                        View and manage your enrolled courses.
                    </p>
                </div>

                <div className="card border-0 shadow-sm mb-4">
                    <div className="card-body p-4">
                        <form
                            onSubmit={handleSearch}
                            className="row g-3 align-items-end"
                        >
                            <div className="col-md-8">
                                <label className="form-label fw-semibold">
                                    Enter Student ID
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={studentId}
                                    onChange={(e) => setStudentId(e.target.value)}
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="col-md-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {loading ? "Loading..." : "View My Courses"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {success && (
                    <div className="alert alert-success">
                        {success}
                    </div>
                )}

                {loading && (
                    <div className="text-center py-4">
                        <div className="spinner-border text-primary"></div>
                        <p className="mt-2 text-secondary">
                            Loading your courses...
                        </p>
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {!loading && searched && !error && enrollments.length === 0 && (
                    <div className="alert alert-info">
                        You have not enrolled in any courses yet.
                    </div>
                )}

                {!loading && enrollments.length > 0 && (
                    <>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="fw-bold mb-0">
                                Your Enrolled Courses
                            </h4>

                            <span className="badge bg-success fs-6">
                                {enrollments.length} Enrolled
                            </span>
                        </div>

                        <div className="row g-4">
                            {enrollments.map((enrollment) => (
                                <div
                                    className="col-md-6 col-lg-4"
                                    key={enrollment.id}
                                >
                                    <div className="card border-0 shadow-sm h-100">
                                        <div className="card-body p-4">

                                            <span className="badge bg-success mb-3">
                                                Enrolled
                                            </span>

                                            <h5 className="fw-bold">
                                                {enrollment.course.title}
                                            </h5>

                                            <p className="text-secondary">
                                                Instructor: {enrollment.course.instructor}
                                            </p>

                                            <p className="small text-secondary">
                                                Enrolled on:{" "}
                                                {new Date(enrollment.enrolledAt).toLocaleDateString()}
                                            </p>

                                            <Link
                                                to={`/courses/${enrollment.course.id}`}
                                                className="btn btn-outline-primary w-100 mt-2"
                                            >
                                                View Course
                                            </Link>

                                            <button
                                                className="btn btn-danger w-100 mt-2"
                                                disabled={unenrollingId === enrollment.course.id}
                                                onClick={() => handleUnenroll(enrollment.course.id)}
                                            >
                                                {unenrollingId === enrollment.course.id
                                                    ? "Unenrolling..."
                                                    : "Unenroll"}
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}

export default MyEnrollments;
