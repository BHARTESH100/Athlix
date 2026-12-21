package com.sportsphere.product;
import jakarta.persistence.*;
import java.math.BigDecimal;
@Entity @Table(name="products")
public class Product {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    private String brand;
    private String sportName;
    private String category;
    @Column(nullable=false,precision=12,scale=2) private BigDecimal price;
    @Column(precision=12,scale=2) private BigDecimal oldPrice;
    @Column(length=1000) private String imageUrl;
    private String tag;
    private Integer stock=20;
    protected Product(){}
    public Product(String name,String brand,String sportName,String category,BigDecimal price,BigDecimal oldPrice,String imageUrl,String tag,Integer stock){this.name=name;this.brand=brand;this.sportName=sportName;this.category=category;this.price=price;this.oldPrice=oldPrice;this.imageUrl=imageUrl;this.tag=tag;this.stock=stock;}
    public Long getId(){return id;} public String getName(){return name;} public String getBrand(){return brand;} public String getSportName(){return sportName;} public String getCategory(){return category;} public BigDecimal getPrice(){return price;} public BigDecimal getOldPrice(){return oldPrice;} public String getImageUrl(){return imageUrl;} public String getTag(){return tag;} public Integer getStock(){return stock;}
}
