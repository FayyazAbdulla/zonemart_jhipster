package com.zonemart.domain;

import static com.zonemart.domain.CartItemTestSamples.*;
import static com.zonemart.domain.CategoryTestSamples.*;
import static com.zonemart.domain.ProductTestSamples.*;
import static com.zonemart.domain.ProductTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.zonemart.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class ProductTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Product.class);
        Product product1 = getProductSample1();
        Product product2 = new Product();
        assertThat(product1).isNotEqualTo(product2);

        product2.setId(product1.getId());
        assertThat(product1).isEqualTo(product2);

        product2 = getProductSample2();
        assertThat(product1).isNotEqualTo(product2);
    }

    @Test
    void cartItemTest() {
        Product product = getProductRandomSampleGenerator();
        CartItem cartItemBack = getCartItemRandomSampleGenerator();

        product.addCartItem(cartItemBack);
        assertThat(product.getCartItems()).containsOnly(cartItemBack);
        assertThat(cartItemBack.getProduct()).isEqualTo(product);

        product.removeCartItem(cartItemBack);
        assertThat(product.getCartItems()).doesNotContain(cartItemBack);
        assertThat(cartItemBack.getProduct()).isNull();

        product.cartItems(new HashSet<>(Set.of(cartItemBack)));
        assertThat(product.getCartItems()).containsOnly(cartItemBack);
        assertThat(cartItemBack.getProduct()).isEqualTo(product);

        product.setCartItems(new HashSet<>());
        assertThat(product.getCartItems()).doesNotContain(cartItemBack);
        assertThat(cartItemBack.getProduct()).isNull();
    }

    @Test
    void relatedProductTest() {
        Product product = getProductRandomSampleGenerator();
        Product productBack = getProductRandomSampleGenerator();

        product.addRelatedProduct(productBack);
        assertThat(product.getRelatedProducts()).containsOnly(productBack);

        product.removeRelatedProduct(productBack);
        assertThat(product.getRelatedProducts()).doesNotContain(productBack);

        product.relatedProducts(new HashSet<>(Set.of(productBack)));
        assertThat(product.getRelatedProducts()).containsOnly(productBack);

        product.setRelatedProducts(new HashSet<>());
        assertThat(product.getRelatedProducts()).doesNotContain(productBack);
    }

    @Test
    void categoryTest() {
        Product product = getProductRandomSampleGenerator();
        Category categoryBack = getCategoryRandomSampleGenerator();

        product.setCategory(categoryBack);
        assertThat(product.getCategory()).isEqualTo(categoryBack);

        product.category(null);
        assertThat(product.getCategory()).isNull();
    }

    @Test
    void relatedToTest() {
        Product product = getProductRandomSampleGenerator();
        Product productBack = getProductRandomSampleGenerator();

        product.addRelatedTo(productBack);
        assertThat(product.getRelatedTos()).containsOnly(productBack);
        assertThat(productBack.getRelatedProducts()).containsOnly(product);

        product.removeRelatedTo(productBack);
        assertThat(product.getRelatedTos()).doesNotContain(productBack);
        assertThat(productBack.getRelatedProducts()).doesNotContain(product);

        product.relatedTos(new HashSet<>(Set.of(productBack)));
        assertThat(product.getRelatedTos()).containsOnly(productBack);
        assertThat(productBack.getRelatedProducts()).containsOnly(product);

        product.setRelatedTos(new HashSet<>());
        assertThat(product.getRelatedTos()).doesNotContain(productBack);
        assertThat(productBack.getRelatedProducts()).doesNotContain(product);
    }
}
