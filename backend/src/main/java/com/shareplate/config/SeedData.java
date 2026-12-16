package com.shareplate.config;
import com.shareplate.model.Ngo; import com.shareplate.repository.NgoRepository; import org.springframework.context.annotation.*; import org.springframework.boot.CommandLineRunner;
@Configuration public class SeedData {
 @Bean CommandLineRunner seed(NgoRepository r){return args->{if(r.count()==0){Ngo a=new Ngo();a.setName("Helping Hands Foundation");a.setCity("Rajahmundry");a.setContactPerson("Volunteer Coordinator");a.setPhone("9000000001");r.save(a);Ngo b=new Ngo();b.setName("Community Care Trust");b.setCity("Kakinada");b.setContactPerson("NGO Coordinator");b.setPhone("9000000002");r.save(b);}};}
}
