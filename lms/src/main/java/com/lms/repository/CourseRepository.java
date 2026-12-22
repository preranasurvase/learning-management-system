package com.lms.repository;

import java.math.BigDecimal;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.lms.entity.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {

    Page<Course> findByTitleContainingIgnoreCase(
            String title, Pageable pageable);

    Page<Course> findByPriceLessThanEqual(
            BigDecimal price, Pageable pageable);

    Page<Course> findByDurationHoursLessThanEqual(
            Integer durationHours, Pageable pageable);
}