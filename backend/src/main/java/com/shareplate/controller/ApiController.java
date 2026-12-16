package com.shareplate.controller;
import com.shareplate.model.*; import com.shareplate.repository.*; import jakarta.validation.Valid; import org.springframework.web.bind.annotation.*; import org.springframework.http.HttpStatus; import java.util.*;
@RestController @RequestMapping("/api") public class ApiController {
 private final DonationRepository donations; private final NgoRepository ngos;
 public ApiController(DonationRepository d,NgoRepository n){donations=d;ngos=n;}
 @GetMapping("/donations") public List<Donation> donations(@RequestParam(required=false) String city){return city==null||city.isBlank()?donations.findAll():donations.findByCityIgnoreCase(city);}
 @PostMapping("/donations") @ResponseStatus(HttpStatus.CREATED) public Donation create(@Valid @RequestBody Donation d){d.setStatus("AVAILABLE");return donations.save(d);}
 @PatchMapping("/donations/{id}/status") public Donation status(@PathVariable Long id,@RequestParam String value){Donation d=donations.findById(id).orElseThrow();d.setStatus(value);return donations.save(d);}
 @GetMapping("/ngos") public List<Ngo> ngos(){return ngos.findAll();}
 @PostMapping("/ngos") @ResponseStatus(HttpStatus.CREATED) public Ngo createNgo(@Valid @RequestBody Ngo n){return ngos.save(n);}
 @GetMapping("/donations/{id}/matches") public List<Ngo> matches(@PathVariable Long id){Donation d=donations.findById(id).orElseThrow();return ngos.findByCityIgnoreCase(d.getCity());}
}
