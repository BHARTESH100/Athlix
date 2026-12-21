package com.sportsphere.product;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.*;
public interface ProductRepository extends JpaRepository<Product,Long> {
 @Query("select p from Product p where (:q is null or lower(p.name) like lower(concat('%',:q,'%')) or lower(coalesce(p.brand,'')) like lower(concat('%',:q,'%'))) and (:sport is null or lower(p.sportName)=lower(:sport)) order by p.id")
 List<Product> search(@Param("q") String q,@Param("sport") String sport);
}
