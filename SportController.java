package com.sportsphere.sport;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/v1/sports")
public class SportController {
    private final SportRepository repo;
    public SportController(SportRepository repo){this.repo=repo;}
    @GetMapping public List<Sport> all(){return repo.findAllByOrderByNameAsc();}
    @GetMapping("/{slug}") public ResponseEntity<Sport> one(@PathVariable String slug){return repo.findBySlug(slug).map(ResponseEntity::ok).orElseGet(()->ResponseEntity.notFound().build());}
}
