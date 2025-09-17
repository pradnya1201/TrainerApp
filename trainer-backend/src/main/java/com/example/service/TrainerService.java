package com.example.service;

import com.example.dao.TrainerRepository;
import com.example.entity.Trainer;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TrainerService {

    private final TrainerRepository trainerRepository;

    public TrainerService(TrainerRepository trainerRepository) {
        this.trainerRepository = trainerRepository;
    }

    // Add a new trainer
    public Trainer addTrainer(Trainer trainer) {
        return trainerRepository.save(trainer);
    }

    // Get all trainers
    public List<Trainer> getAllTrainers() {
        return trainerRepository.findAll();
    }
}
