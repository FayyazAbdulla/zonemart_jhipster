package com.zonemart.domain;

import static com.zonemart.domain.AppUserTestSamples.*;
import static com.zonemart.domain.CartTestSamples.*;
import static com.zonemart.domain.OrderTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.zonemart.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class AppUserTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(AppUser.class);
        AppUser appUser1 = getAppUserSample1();
        AppUser appUser2 = new AppUser();
        assertThat(appUser1).isNotEqualTo(appUser2);

        appUser2.setId(appUser1.getId());
        assertThat(appUser1).isEqualTo(appUser2);

        appUser2 = getAppUserSample2();
        assertThat(appUser1).isNotEqualTo(appUser2);
    }

    @Test
    void cartTest() {
        AppUser appUser = getAppUserRandomSampleGenerator();
        Cart cartBack = getCartRandomSampleGenerator();

        appUser.addCart(cartBack);
        assertThat(appUser.getCarts()).containsOnly(cartBack);
        assertThat(cartBack.getUser()).isEqualTo(appUser);

        appUser.removeCart(cartBack);
        assertThat(appUser.getCarts()).doesNotContain(cartBack);
        assertThat(cartBack.getUser()).isNull();

        appUser.carts(new HashSet<>(Set.of(cartBack)));
        assertThat(appUser.getCarts()).containsOnly(cartBack);
        assertThat(cartBack.getUser()).isEqualTo(appUser);

        appUser.setCarts(new HashSet<>());
        assertThat(appUser.getCarts()).doesNotContain(cartBack);
        assertThat(cartBack.getUser()).isNull();
    }

    @Test
    void orderTest() {
        AppUser appUser = getAppUserRandomSampleGenerator();
        Order orderBack = getOrderRandomSampleGenerator();

        appUser.addOrder(orderBack);
        assertThat(appUser.getOrders()).containsOnly(orderBack);
        assertThat(orderBack.getCustomer()).isEqualTo(appUser);

        appUser.removeOrder(orderBack);
        assertThat(appUser.getOrders()).doesNotContain(orderBack);
        assertThat(orderBack.getCustomer()).isNull();

        appUser.orders(new HashSet<>(Set.of(orderBack)));
        assertThat(appUser.getOrders()).containsOnly(orderBack);
        assertThat(orderBack.getCustomer()).isEqualTo(appUser);

        appUser.setOrders(new HashSet<>());
        assertThat(appUser.getOrders()).doesNotContain(orderBack);
        assertThat(orderBack.getCustomer()).isNull();
    }
}
