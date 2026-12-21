package com.sportsphere.product;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/v1/products")
public class ProductController {
 private final ProductRepository repo;
 public ProductController(ProductRepository repo){this.repo=repo;}
 @GetMapping public List<Product> all(@RequestParam(required=false) String q,@RequestParam(required=false) String sport){return repo.search((q==null||q.isBlank())?null:q,(sport==null||sport.isBlank()||sport.equalsIgnoreCase("all"))?null:sport);}
 @GetMapping("/{id}") public Product one(@PathVariable Long id){return repo.findById(id).orElseThrow();}
}
