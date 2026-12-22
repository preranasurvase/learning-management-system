
package com.lms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.lms.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {

    // Search courses by title (case-insensitive)
    Page<Course> findByTitleContainingIgnoreCase(
            String title, Pageable pageable);
}
