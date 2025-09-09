package com.zonemart.service.mapper;

import com.zonemart.domain.AppUser;
import com.zonemart.domain.Cart;
import com.zonemart.service.dto.AppUserDTO;
import com.zonemart.service.dto.CartDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Cart} and its DTO {@link CartDTO}.
 */
@Mapper(componentModel = "spring")
public interface CartMapper extends EntityMapper<CartDTO, Cart> {
    @Mapping(target = "user", source = "user", qualifiedByName = "appUserId")
    CartDTO toDto(Cart s);

    @Named("appUserId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    AppUserDTO toDtoAppUserId(AppUser appUser);
}
