
package com.shareplate.controller;

import com.shareplate.model.*;
import com.shareplate.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pickups")
public class PickupController {

    private final PickupRepository pickups;
    private final DonationRepository donations;
    private final NgoRepository ngos;

    public PickupController(
            PickupRepository pickups,
            DonationRepository donations,
            NgoRepository ngos) {
        this.pickups = pickups;
        this.donations = donations;
        this.ngos = ngos;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Pickup schedule(@RequestBody PickupRequest request) {

        Donation donation = donations.findById(request.donationId)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        Ngo ngo = ngos.findById(request.ngoId)
                .orElseThrow(() -> new RuntimeException("NGO not found"));

        Pickup pickup = new Pickup();
        pickup.setDonation(donation);
        pickup.setNgo(ngo);
       pickup.setPickupDateTime(request.pickupDateTime);
pickup.setNotes(request.notes);

// Update donation status
donation.setStatus("SCHEDULED");
donations.save(donation);

return pickups.save(pickup);
        
    }

    @GetMapping
    public List<Pickup> getAllPickups() {
        return pickups.findAll();
    }

    @GetMapping("/donation/{donationId}")
    public List<Pickup> getByDonation(@PathVariable Long donationId) {
        return pickups.findByDonationId(donationId);
    }

    public static class PickupRequest {
        public Long donationId;
        public Long ngoId;
        public java.time.LocalDateTime pickupDateTime;
        public String notes;
    }
}
