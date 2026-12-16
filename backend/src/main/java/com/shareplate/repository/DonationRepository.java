package com.shareplate.repository;
import com.shareplate.model.Donation; import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface DonationRepository extends JpaRepository<Donation,Long>{List<Donation> findByCityIgnoreCase(String city);}
