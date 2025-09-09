package com.zonemart.service.mapper;

import com.zonemart.domain.Category;
import com.zonemart.domain.Product;
import com.zonemart.service.dto.CategoryDTO;
import com.zonemart.service.dto.ProductDTO;
import java.util.Set;
import java.util.stream.Collectors;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Product} and its DTO {@link ProductDTO}.
 */
@Mapper(componentModel = "spring")
public interface ProductMapper extends EntityMapper<ProductDTO, Product> {
    @Mapping(target = "relatedProducts", source = "relatedProducts", qualifiedByName = "productIdSet")
    @Mapping(target = "category", source = "category", qualifiedByName = "categoryId")
    @Mapping(target = "relatedTos", source = "relatedTos", qualifiedByName = "productIdSet")
    ProductDTO toDto(Product s);

    @Mapping(target = "removeRelatedProduct", ignore = true)
    @Mapping(target = "relatedTos", ignore = true)
    @Mapping(target = "removeRelatedTo", ignore = true)
    Product toEntity(ProductDTO productDTO);

    @Named("productId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    ProductDTO toDtoProductId(Product product);

    @Named("productIdSet")
    default Set<ProductDTO> toDtoProductIdSet(Set<Product> product) {
        return product.stream().map(this::toDtoProductId).collect(Collectors.toSet());
    }

    @Named("categoryId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    CategoryDTO toDtoCategoryId(Category category);
}
