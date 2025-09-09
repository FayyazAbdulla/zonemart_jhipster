package com.zonemart.service.mapper;

import com.zonemart.domain.Order;
import com.zonemart.domain.Shipment;
import com.zonemart.service.dto.OrderDTO;
import com.zonemart.service.dto.ShipmentDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Shipment} and its DTO {@link ShipmentDTO}.
 */
@Mapper(componentModel = "spring")
public interface ShipmentMapper extends EntityMapper<ShipmentDTO, Shipment> {
    @Mapping(target = "order", source = "order", qualifiedByName = "orderId")
    ShipmentDTO toDto(Shipment s);

    @Named("orderId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    OrderDTO toDtoOrderId(Order order);
}
