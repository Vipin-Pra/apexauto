package com.autoparts.repository;

import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FitmentRepository extends JpaRepository<Fitment, Long> {

    @Query("SELECT f FROM Fitment f JOIN FETCH f.vehicle JOIN FETCH f.product WHERE f.product.id = :productId")
    List<Fitment> findByProductId(@Param("productId") Long productId);

    @Query("SELECT f FROM Fitment f JOIN FETCH f.vehicle JOIN FETCH f.product WHERE f.vehicle.id = :vehicleId")
    List<Fitment> findByVehicleId(@Param("vehicleId") Long vehicleId);

    boolean existsByProductIdAndVehicleId(Long productId, Long vehicleId);

    @Modifying
    @Query("DELETE FROM Fitment f WHERE f.product.id = :productId AND f.vehicle.id = :vehicleId")
    void deleteByProductIdAndVehicleId(@Param("productId") Long productId, @Param("vehicleId") Long vehicleId);

    @Query("""
        SELECT f.product FROM Fitment f
        WHERE f.vehicle.id = :vehicleId
          AND f.product.active = true
    """)
    Page<Product> findActiveProductsByVehicleId(@Param("vehicleId") Long vehicleId, Pageable pageable);
}
