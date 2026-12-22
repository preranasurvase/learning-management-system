package com.lms.Service;

import java.math.BigDecimal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.lms.entity.Course;
import com.lms.exception.ResourceNotFoundException;
import com.lms.repository.CourseRepository;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    public Page<Course> getAllCourses(Pageable pageable) {
        return courseRepository.findAll(pageable);
    }

    public Page<Course> searchCourses(String title, Pageable pageable) {
        return courseRepository.findByTitleContainingIgnoreCase(title, pageable);
    }

    public Page<Course> filterCoursesByPrice(BigDecimal price, Pageable pageable) {
        return courseRepository.findByPriceLessThanEqual(price, pageable);
    }

    public Page<Course> filterCoursesByDuration(Integer durationHours, Pageable pageable) {
        return courseRepository.findByDurationHoursLessThanEqual(durationHours, pageable);
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Course not found with ID: " + id));
    }
}