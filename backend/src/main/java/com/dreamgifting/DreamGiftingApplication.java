package com.dreamgifting;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class DreamGiftingApplication {
    public static void main(String[] args) {
        SpringApplication.run(DreamGiftingApplication.class, args);
    }
}
