package com.ecosync.controller;

import com.ecosync.model.Donation;
import com.ecosync.model.Logistics;
import com.ecosync.repository.DonationRepository;
import com.ecosync.repository.LogisticsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/logistics")
public class LogisticsController {

    @Autowired
    private DonationRepository donationRepository;

    @Autowired
    private LogisticsRepository logisticsRepository;

    @PostMapping("/claim/{donationId}")
    @Transactional
    public Logistics claimDonation(@PathVariable Long donationId, @RequestParam Long ngoId) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        if (donation.getStatus() != Donation.DonationStatus.AVAILABLE) {
            throw new RuntimeException("Donation is no longer available");
        }

        // ACID-compliant claim logic
        donation.setStatus(Donation.DonationStatus.CLAIMED);
        donationRepository.save(donation);

        Logistics logistics = new Logistics();
        logistics.setDonation(donation);
        // Set NGO and other details...
        logistics.setDeliveryStatus("CLAIMED");

        return logisticsRepository.save(logistics);
    }
}
