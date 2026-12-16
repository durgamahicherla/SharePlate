package com.shareplate.model;
import jakarta.persistence.*; import jakarta.validation.constraints.*;
@Entity @Table(name="ngos") public class Ngo {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String name; @NotBlank private String city; @NotBlank private String contactPerson; @NotBlank private String phone;
 public Long getId(){return id;} public String getName(){return name;} public void setName(String v){name=v;} public String getCity(){return city;} public void setCity(String v){city=v;}
 public String getContactPerson(){return contactPerson;} public void setContactPerson(String v){contactPerson=v;} public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
}
