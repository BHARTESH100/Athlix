package com.sportsphere.config;

import com.sportsphere.sport.*;
import com.sportsphere.product.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {
 @Bean CommandLineRunner seed(SportRepository sports,ProductRepository products) {
  return args -> {
   if(sports.count()==0) {
    sports.saveAll(List.of(
     new Sport("Athletics","athletics","Individual sports","Track and field, running and jumping events.","🏃"),
     new Sport("Badminton","badminton","Racket sports","Fast-paced racket sport for singles and doubles.","🏸"),
     new Sport("Basketball","basketball","Team sports","Team game focused on skill, speed and teamwork.","🏀"),
     new Sport("Boxing","boxing","Combat sports","Combat sport built around technique and discipline.","🥊"),
     new Sport("Chess","chess","Mind sports","Strategy, planning and competitive thinking.","♟️"),
     new Sport("Cricket","cricket","Team sports","Discover cricket gear, players and competitions.","🏏"),
     new Sport("Football","football","Team sports","The world's game, from local grounds to global stages.","⚽"),
     new Sport("Hockey","hockey","Team sports","Fast team sport played with sticks and a ball.","🏑"),
     new Sport("Swimming","swimming","Individual sports","Train across strokes, distances and disciplines.","🏊"),
     new Sport("Tennis","tennis","Racket sports","Singles and doubles court sport.","🎾"),
     new Sport("Volleyball","volleyball","Team sports","Team sport played over a net.","🏐"),
     new Sport("Wrestling","wrestling","Combat sports","Grappling sport focused on strength and technique.","🤼")
    ));
   }
   if(products.count()==0) {
    products.saveAll(List.of(
     new Product("Pro English Willow Bat","STRIKE LAB","Cricket","Equipment",new BigDecimal("8499"),new BigDecimal("9999"),"https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=900","Bestseller",18),
     new Product("Velocity Match Football","FIELDWORK","Football","Equipment",new BigDecimal("2199"),new BigDecimal("2799"),"https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=900","Match ready",35),
     new Product("Aero Carbon Racket","COURT CO.","Badminton","Equipment",new BigDecimal("4299"),new BigDecimal("4999"),"https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900","Lightweight",22),
     new Product("Court Elite Basketball","NEXT PLAY","Basketball","Equipment",new BigDecimal("1899"),new BigDecimal("2299"),"https://images.unsplash.com/photo-1519861531473-9200262188bf?w=900","Top rated",28)
    ));
   }
  };
 }
}
