package com.sportsphere.sport;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface SportRepository extends JpaRepository<Sport,Long> {
    Optional<Sport> findBySlug(String slug);
    List<Sport> findAllByOrderByNameAsc();
}
