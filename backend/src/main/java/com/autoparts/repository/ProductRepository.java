package com.autoparts.repository;

import com.autoparts.entity.Product;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    Page<Product> findByActiveTrue(Pageable pageable);

    Optional<Product> findBySku(String sku);

    boolean existsBySku(String sku);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT p FROM Product p WHERE p.id = :id")
    Optional<Product> findByIdForUpdate(@Param("id") Long id);

    @Query("""
        SELECT p FROM Product p
        WHERE (:activeOnly IS NULL OR p.active = :activeOnly)
          AND (:category IS NULL OR LOWER(TRIM(p.category)) = LOWER(TRIM(:category)))
          AND (
            :query IS NULL
            OR LOWER(p.name) LIKE LOWER(CONCAT('%', TRIM(:query), '%'))
            OR LOWER(p.sku) LIKE LOWER(CONCAT('%', TRIM(:query), '%'))
            OR LOWER(COALESCE(p.oemPartNumber, '')) LIKE LOWER(CONCAT('%', TRIM(:query), '%'))
            OR LOWER(COALESCE(p.brand, '')) LIKE LOWER(CONCAT('%', TRIM(:query), '%'))
          )
    """)
    Page<Product> searchProducts(
        @Param("query") String query,
        @Param("category") String category,
        @Param("activeOnly") Boolean activeOnly,
        Pageable pageable
    );

    @Query("""
        SELECT DISTINCT p FROM Product p
        JOIN Fitment f ON f.product.id = p.id
        WHERE f.vehicle.id = :vehicleId
          AND (:activeOnly IS NULL OR p.active = :activeOnly)
    """)
    Page<Product> findProductsByVehicleId(
        @Param("vehicleId") Long vehicleId,
        @Param("activeOnly") Boolean activeOnly,
        Pageable pageable
    );

    @Query("SELECT COUNT(p) FROM Product p WHERE p.stockQuantity < :threshold")
    long countLowStockProducts(@Param("threshold") int threshold);
}
