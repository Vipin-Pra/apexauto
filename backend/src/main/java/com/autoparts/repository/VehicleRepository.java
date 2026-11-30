package com.autoparts.repository;

import com.autoparts.entity.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

    @Query("SELECT DISTINCT v.year FROM Vehicle v ORDER BY v.year DESC")
    List<Integer> findDistinctYears();

    @Query("SELECT DISTINCT v.make FROM Vehicle v WHERE v.year = :year ORDER BY v.make ASC")
    List<String> findDistinctMakesByYear(@Param("year") Integer year);

    @Query("SELECT DISTINCT v.model FROM Vehicle v WHERE v.year = :year AND LOWER(TRIM(v.make)) = LOWER(TRIM(:make)) ORDER BY v.model ASC")
    List<String> findDistinctModelsByYearAndMake(@Param("year") Integer year, @Param("make") String make);

    @Query("SELECT v FROM Vehicle v WHERE v.year = :year AND LOWER(TRIM(v.make)) = LOWER(TRIM(:make)) AND LOWER(TRIM(v.model)) = LOWER(TRIM(:model)) ORDER BY v.submodel ASC, v.engine ASC")
    List<Vehicle> findVariants(
        @Param("year") Integer year,
        @Param("make") String make,
        @Param("model") String model
    );

    @Query("""
        SELECT v FROM Vehicle v
        WHERE v.year = :year
          AND LOWER(TRIM(v.make)) = LOWER(TRIM(:make))
          AND LOWER(TRIM(v.model)) = LOWER(TRIM(:model))
          AND (:submodel IS NULL OR LOWER(TRIM(COALESCE(v.submodel, ''))) = LOWER(TRIM(:submodel)))
          AND (:engine IS NULL OR LOWER(TRIM(COALESCE(v.engine, ''))) = LOWER(TRIM(:engine)))
        ORDER BY v.id ASC
    """)
    List<Vehicle> resolveVehicleVariants(
        @Param("year") Integer year,
        @Param("make") String make,
        @Param("model") String model,
        @Param("submodel") String submodel,
        @Param("engine") String engine
    );

    boolean existsByYearAndMakeIgnoreCaseAndModelIgnoreCase(Integer year, String make, String model);
}
