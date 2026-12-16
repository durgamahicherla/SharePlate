package com.shareplate.model;
import jakarta.persistence.*; import jakarta.validation.constraints.*; import java.time.LocalDateTime;
@Entity public class Donation {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String donorName; @NotBlank private String foodName; @NotBlank private String category;
 @Positive private int quantity; @NotBlank private String unit; @NotBlank private String city;
 @NotBlank private String pickupAddress; @NotBlank private String contactNumber;
 private LocalDateTime availableUntil; private String status="AVAILABLE";
 private LocalDateTime createdAt=LocalDateTime.now();
 public Long getId(){return id;} public String getDonorName(){return donorName;} public void setDonorName(String v){donorName=v;}
 public String getFoodName(){return foodName;} public void setFoodName(String v){foodName=v;} public String getCategory(){return category;} public void setCategory(String v){category=v;}
 public int getQuantity(){return quantity;} public void setQuantity(int v){quantity=v;} public String getUnit(){return unit;} public void setUnit(String v){unit=v;}
 public String getCity(){return city;} public void setCity(String v){city=v;} public String getPickupAddress(){return pickupAddress;} public void setPickupAddress(String v){pickupAddress=v;}
 public String getContactNumber(){return contactNumber;} public void setContactNumber(String v){contactNumber=v;} public LocalDateTime getAvailableUntil(){return availableUntil;} public void setAvailableUntil(LocalDateTime v){availableUntil=v;}
 public String getStatus(){return status;} public void setStatus(String v){status=v;} public LocalDateTime getCreatedAt(){return createdAt;}
}
