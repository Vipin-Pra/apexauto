package com.autoparts.util;

import com.autoparts.exception.BadRequestException;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import java.util.Set;

/**
 * Utility for safely constructing bounded Pageable objects with allowlisted sort fields.
 */
public final class PaginationUtils {

    public static final int MAX_PAGE_SIZE = 100;

    public static final Set<String> PRODUCT_SORT_FIELDS = Set.of(
        "id", "sku", "name", "price", "stockQuantity", "category", "brand", "createdAt", "updatedAt", "active"
    );

    public static final Set<String> ORDER_SORT_FIELDS = Set.of(
        "id", "orderNumber", "totalAmount", "orderStatus", "paymentStatus", "createdAt", "updatedAt"
    );

    private PaginationUtils() {
    }

    public static Pageable createPageable(
        int page,
        int size,
        String sortBy,
        String sortDirection,
        Set<String> allowedSortFields,
        String defaultSortField
    ) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), MAX_PAGE_SIZE);

        String targetSort = (sortBy == null || sortBy.isBlank()) ? defaultSortField : sortBy.trim();
        if (!allowedSortFields.contains(targetSort)) {
            throw new BadRequestException("Invalid sort field: " + targetSort);
        }

        Sort.Direction direction = "desc".equalsIgnoreCase(sortDirection)
            ? Sort.Direction.DESC
            : Sort.Direction.ASC;

        return PageRequest.of(safePage, safeSize, Sort.by(direction, targetSort));
    }
}
