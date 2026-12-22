package com.lms.Controllers;

import java.math.BigDecimal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.lms.entity.Course;
import com.lms.Service.CourseService;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:5173")
public class CourseController {

    @Autowired
    private CourseService courseService;

    // Create a new course
    @PostMapping
    public Course createCourse(@Valid @RequestBody Course course) {
        return courseService.createCourse(course);
    }

    // Get all courses with pagination, search and filters
    @GetMapping
    public Page<Course> getAllCourses(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) Integer maxDuration,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);

        if (maxPrice != null) {
            return courseService.filterCoursesByPrice(maxPrice, pageable);
        }

        if (maxDuration != null) {
            return courseService.filterCoursesByDuration(maxDuration, pageable);
        }

        if (title != null && !title.isBlank()) {
            return courseService.searchCourses(title, pageable);
        }

        return courseService.getAllCourses(pageable);
    }

    // Get course by ID
    @GetMapping("/{id}")
    public Course getCourseById(@PathVariable Long id) {
        return courseService.getCourseById(id);
    }
}