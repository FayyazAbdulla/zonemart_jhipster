package com.zonemart.domain;

import static com.zonemart.domain.AppUserTestSamples.*;
import static com.zonemart.domain.OrderTestSamples.*;
import static com.zonemart.domain.PaymentTestSamples.*;
import static com.zonemart.domain.ShipmentTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.zonemart.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class OrderTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Order.class);
        Order order1 = getOrderSample1();
        Order order2 = new Order();
        assertThat(order1).isNotEqualTo(order2);

        order2.setId(order1.getId());
        assertThat(order1).isEqualTo(order2);

        order2 = getOrderSample2();
        assertThat(order1).isNotEqualTo(order2);
    }

    @Test
    void paymentTest() {
        Order order = getOrderRandomSampleGenerator();
        Payment paymentBack = getPaymentRandomSampleGenerator();

        order.addPayment(paymentBack);
        assertThat(order.getPayments()).containsOnly(paymentBack);
        assertThat(paymentBack.getOrder()).isEqualTo(order);

        order.removePayment(paymentBack);
        assertThat(order.getPayments()).doesNotContain(paymentBack);
        assertThat(paymentBack.getOrder()).isNull();

        order.payments(new HashSet<>(Set.of(paymentBack)));
        assertThat(order.getPayments()).containsOnly(paymentBack);
        assertThat(paymentBack.getOrder()).isEqualTo(order);

        order.setPayments(new HashSet<>());
        assertThat(order.getPayments()).doesNotContain(paymentBack);
        assertThat(paymentBack.getOrder()).isNull();
    }

    @Test
    void shipmentTest() {
        Order order = getOrderRandomSampleGenerator();
        Shipment shipmentBack = getShipmentRandomSampleGenerator();

        order.addShipment(shipmentBack);
        assertThat(order.getShipments()).containsOnly(shipmentBack);
        assertThat(shipmentBack.getOrder()).isEqualTo(order);

        order.removeShipment(shipmentBack);
        assertThat(order.getShipments()).doesNotContain(shipmentBack);
        assertThat(shipmentBack.getOrder()).isNull();

        order.shipments(new HashSet<>(Set.of(shipmentBack)));
        assertThat(order.getShipments()).containsOnly(shipmentBack);
        assertThat(shipmentBack.getOrder()).isEqualTo(order);

        order.setShipments(new HashSet<>());
        assertThat(order.getShipments()).doesNotContain(shipmentBack);
        assertThat(shipmentBack.getOrder()).isNull();
    }

    @Test
    void customerTest() {
        Order order = getOrderRandomSampleGenerator();
        AppUser appUserBack = getAppUserRandomSampleGenerator();

        order.setCustomer(appUserBack);
        assertThat(order.getCustomer()).isEqualTo(appUserBack);

        order.customer(null);
        assertThat(order.getCustomer()).isNull();
    }
}
