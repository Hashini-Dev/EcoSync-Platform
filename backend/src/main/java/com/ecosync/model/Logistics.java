package com.ecosync.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "logistics")
@Data
public class Logistics {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "donation_id")
    private Donation donation;

    @ManyToOne
    @JoinColumn(name = "volunteer_id")
    private User volunteer;

    @ManyToOne
    @JoinColumn(name = "ngo_id")
    private User ngo;

    private LocalDateTime pickupTime;
    private String deliveryStatus; // e.g., PENDING, IN_TRANSIT, DELIVERED
}
