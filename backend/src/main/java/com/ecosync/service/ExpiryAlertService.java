package com.ecosync.service;

import com.ecosync.model.Donation;
import com.ecosync.repository.DonationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ExpiryAlertService {

    @Autowired
    private DonationRepository donationRepository;

    @Scheduled(fixedRate = 60000) // Check every minute
    public void checkExpiries() {
        LocalDateTime now = LocalDateTime.now();
        // Simple logic for expiry status update
        List<Donation> expiringSoon = donationRepository.findAll().stream()
                .filter(d -> d.getStatus() == Donation.DonationStatus.AVAILABLE && d.getExpiryTime().isBefore(now))
                .toList();
        
        expiringSoon.forEach(d -> {
            d.setStatus(Donation.DonationStatus.EXPIRED);
            donationRepository.save(d);
            System.out.println("Alert: Donation " + d.getItemName() + " has expired.");
        });
    }
}
