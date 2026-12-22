
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const getCourses = (
    page = 0,
    size = 10,
    title = "",
    maxPrice = "",
    maxDuration = ""
) => api.get("/courses", {
    params: {
        page,
        size,
        title: title || undefined,
        maxPrice: maxPrice || undefined,
        maxDuration: maxDuration || undefined
    }
});

export const getCourseById = (id) =>
    api.get(`/courses/${id}`);

export const enrollStudent = (studentId, courseId) =>
    api.post("/enrollments", { studentId, courseId });

export const getMyEnrollments = (studentId) =>
    api.get(`/students/${studentId}/enrollments`);

export default api;
export const unenrollStudent = (studentId, courseId) =>
    api.delete(`/students/${studentId}/enrollments/${courseId}`);