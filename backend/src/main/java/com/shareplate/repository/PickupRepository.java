
package com.shareplate.repository;

import com.shareplate.model.Pickup;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PickupRepository extends JpaRepository<Pickup, Long> {

    List<Pickup> findByDonationId(Long donationId);

    Optional<Pickup> findFirstByDonationIdOrderByCreatedAtDesc(Long donationId);
}
