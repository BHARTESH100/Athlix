package com.sportsphere.sport;
import jakarta.persistence.*;
@Entity @Table(name="sports")
public class Sport {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,unique=true) private String slug;
    @Column(nullable=false) private String name;
    private String category;
    @Column(length=1000) private String description;
    private String icon;
    protected Sport(){}
    public Sport(String name,String slug,String category,String description,String icon){this.name=name;this.slug=slug;this.category=category;this.description=description;this.icon=icon;}
    public Long getId(){return id;} public String getSlug(){return slug;} public String getName(){return name;} public String getCategory(){return category;} public String getDescription(){return description;} public String getIcon(){return icon;}
}
