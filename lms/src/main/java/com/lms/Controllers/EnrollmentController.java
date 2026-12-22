
package com.lms.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.lms.dto.EnrollmentRequest;
import com.lms.entity.Enrollment;
import com.lms.Service.EnrollmentService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class EnrollmentController {

    @Autowired
    private EnrollmentService enrollmentService;

    @PostMapping("/enrollments")
    public Enrollment enrollStudent(
            @Valid @RequestBody EnrollmentRequest request) {
        return enrollmentService.enrollStudent(request);
    }

    @GetMapping("/students/{studentId}/enrollments")
    public List<Enrollment> getStudentEnrollments(
            @PathVariable Long studentId) {
        return enrollmentService.getStudentEnrollments(studentId);
    }

    @DeleteMapping("/students/{studentId}/enrollments/{courseId}")
    public ResponseEntity<String> unenrollStudent(
            @PathVariable Long studentId,
            @PathVariable Long courseId) {

        enrollmentService.unenrollStudent(studentId, courseId);

        return ResponseEntity.ok("Successfully unenrolled from course");
    }
}
