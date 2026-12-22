

package com.lms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.lms.entity.Enrollment;

public interface EnrollmentRepository
        extends JpaRepository<Enrollment, Long> {

    boolean existsByStudent_IdAndCourse_Id(
            Long studentId, Long courseId);

    List<Enrollment> findByStudent_Id(Long studentId);

    Optional<Enrollment> findByStudent_IdAndCourse_Id(
            Long studentId, Long courseId);
}
