
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCourses } from "../services/api";

function Home() {
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [maxDuration, setMaxDuration] = useState("");
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadCourses();
    }, [page]);

    const loadCourses = async (
        title = search,
        price = maxPrice,
        duration = maxDuration
    ) => {
        try {
            setLoading(true);
            setError("");

            const response = await getCourses(
                page,
                6,
                title,
                price,
                duration
            );

            setCourses(response.data.content || []);
            setTotalPages(response.data.totalPages || 0);
            setTotalElements(response.data.totalElements || 0);
        } catch (err) {
            setError("Unable to load courses. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (event) => {
        event.preventDefault();
        setPage(0);
        loadCourses(search, maxPrice, maxDuration);
    };

    const handleReset = () => {
        setSearch("");
        setMaxPrice("");
        setMaxDuration("");
        setPage(0);
        loadCourses("", "", "");
    };

    return (
        <div className="bg-light min-vh-100">

            <section className="bg-primary text-white py-5">
                <div className="container py-4">
                    <div className="row align-items-center">
                        <div className="col-lg-8">
                            <span className="badge bg-warning text-dark mb-3">
                                LEARN • GROW • SUCCEED
                            </span>

                            <h1 className="display-4 fw-bold mb-3">
                                Unlock Your Potential With Online Learning
                            </h1>

                            <p className="lead mb-4">
                                Explore expert-led courses and build the skills
                                you need for your future career.
                            </p>

                            <form onSubmit={handleSearch}>
                                <div className="d-flex gap-2 flex-wrap">
                                    <input
                                        type="text"
                                        className="form-control form-control-lg"
                                        placeholder="Search your favourite course..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        style={{ maxWidth: "450px" }}
                                    />

                                    <button
                                        className="btn btn-warning btn-lg fw-semibold"
                                        type="submit"
                                    >
                                        Search Courses
                                    </button>
                                </div>

                                <div className="row g-3 mt-2">
                                    <div className="col-md-4">
                                        <input
                                            type="number"
                                            min="0"
                                            className="form-control"
                                            placeholder="Maximum Price (₹)"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value)}
                                        />
                                    </div>

                                    <div className="col-md-4">
                                        <input
                                            type="number"
                                            min="1"
                                            className="form-control"
                                            placeholder="Maximum Duration (Hours)"
                                            value={maxDuration}
                                            onChange={(e) => setMaxDuration(e.target.value)}
                                        />
                                    </div>

                                    <div className="col-md-4">
                                        <button
                                            type="button"
                                            className="btn btn-outline-light w-100"
                                            onClick={handleReset}
                                        >
                                            Reset Filters
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container py-5">

                <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
                    <div>
                        <h2 className="fw-bold">Explore Our Courses</h2>
                        <p className="text-secondary mb-0">
                            Find the right course for your career.
                        </p>
                    </div>

                    <span className="badge bg-primary fs-6">
                        {totalElements} Courses
                    </span>
                </div>

                {loading && (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary"></div>
                        <p className="mt-3 text-secondary">Loading courses...</p>
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                {!loading && !error && courses.length === 0 && (
                    <div className="alert alert-info">
                        No courses found.
                    </div>
                )}

                <div className="row g-4">
                    {courses.map((course) => (
                        <div className="col-md-6 col-lg-4" key={course.id}>
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-body p-4">

                                    <span className="badge bg-primary-subtle text-primary mb-3">
                                        Professional Course
                                    </span>

                                    <h4 className="card-title fw-bold">
                                        {course.title}
                                    </h4>

                                    <p className="text-secondary">
                                        {course.description}
                                    </p>

                                    <hr />

                                    <p className="mb-2">
                                        <strong>Instructor:</strong>{" "}
                                        {course.instructor}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Duration:</strong>{" "}
                                        {course.durationHours} Hours
                                    </p>

                                    <h4 className="text-primary fw-bold mt-3">
                                        ₹{course.price}
                                    </h4>

                                    <Link
                                        to={`/courses/${course.id}`}
                                        className="btn btn-primary w-100 mt-3"
                                    >
                                        View Course Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {!loading && totalPages > 1 && (
                    <div className="d-flex justify-content-center align-items-center gap-3 mt-5">

                        <button
                            className="btn btn-outline-primary"
                            disabled={page === 0}
                            onClick={() => setPage(page - 1)}
                        >
                            Previous
                        </button>

                        <span className="fw-semibold">
                            Page {page + 1} of {totalPages}
                        </span>

                        <button
                            className="btn btn-outline-primary"
                            disabled={page >= totalPages - 1}
                            onClick={() => setPage(page + 1)}
                        >
                            Next
                        </button>

                    </div>
                )}

            </section>
        </div>
    );
}

export default Home;
