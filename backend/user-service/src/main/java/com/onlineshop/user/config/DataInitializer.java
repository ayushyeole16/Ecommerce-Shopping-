package com.onlineshop.user.config;

import com.onlineshop.user.model.User;
import com.onlineshop.user.model.Role;
import com.onlineshop.user.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            // Check if admin already exists
            if (userRepository.findByEmail("admin@seedstore.com").isEmpty()) {
                User admin = new User();
                admin.setName("Admin User");
                admin.setEmail("admin@seedstore.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(Role.ADMIN);
                admin.setAddress("Admin Office");
                userRepository.save(admin);
                System.out.println("✅ Admin user created: admin@seedstore.com / admin123");
            }
        };
    }
}
