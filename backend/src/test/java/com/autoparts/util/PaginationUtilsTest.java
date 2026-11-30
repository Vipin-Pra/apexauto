package com.autoparts.util;

import com.autoparts.exception.BadRequestException;
import org.junit.jupiter.api.Test;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;

class PaginationUtilsTest {

    @Test
    void testPageAndSizeAreClampedToSafeBounds() {
        Pageable pageable = PaginationUtils.createPageable(
            -5, 99999, "price", "desc", PaginationUtils.PRODUCT_SORT_FIELDS, "id"
        );

        assertThat(pageable.getPageNumber()).isEqualTo(0);
        assertThat(pageable.getPageSize()).isEqualTo(PaginationUtils.MAX_PAGE_SIZE);
        assertThat(pageable.getSort().getOrderFor("price")).isNotNull();
        assertThat(pageable.getSort().getOrderFor("price").getDirection()).isEqualTo(Sort.Direction.DESC);
    }

    @Test
    void testInvalidSortFieldThrowsBadRequest() {
        assertThrows(BadRequestException.class, () ->
            PaginationUtils.createPageable(0, 10, "nonExistentColumn", "asc", PaginationUtils.PRODUCT_SORT_FIELDS, "id")
        );
    }
}
