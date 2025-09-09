package com.zonemart.service.mapper;

import com.zonemart.domain.AppUser;
import com.zonemart.domain.Order;
import com.zonemart.service.dto.AppUserDTO;
import com.zonemart.service.dto.OrderDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Order} and its DTO {@link OrderDTO}.
 */
@Mapper(componentModel = "spring")
public interface OrderMapper extends EntityMapper<OrderDTO, Order> {
    @Mapping(target = "customer", source = "customer", qualifiedByName = "appUserId")
    OrderDTO toDto(Order s);

    @Named("appUserId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    AppUserDTO toDtoAppUserId(AppUser appUser);
}
