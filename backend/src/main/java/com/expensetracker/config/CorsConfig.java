package com.expensetracker.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                // Orígenes permitidos:
                // - http://localhost:4200: Angular dev server local
                // - http://localhost: Docker Compose (Nginx en puerto 80)
                // - http://localhost:80: Explícito para Docker
                // - http://frontend: Docker network hostname
                .allowedOrigins(
                    "http://localhost:4200",
                    "http://localhost",
                    "http://localhost:80",
                    "http://frontend"
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }

}
