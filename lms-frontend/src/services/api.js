
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const getCourses = (page = 0, size = 10, title = "") => {
    return api.get("/courses", {
        params: { page, size, title: title || undefined }
    });
};

export const getCourseById = (id) => {
    return api.get(`/courses/${id}`);
};

export const enrollStudent = (studentId, courseId) => {
    return api.post("/enrollments", {
        studentId,
        courseId
    });
};

export const getMyEnrollments = (studentId) => {
    return api.get(`/students/${studentId}/enrollments`);
};

export default api;
