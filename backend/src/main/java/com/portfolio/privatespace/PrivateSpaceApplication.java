package com.portfolio.privatespace;

import com.portfolio.privatespace.config.AppProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(AppProperties.class)
public class PrivateSpaceApplication {

    public static void main(String[] args) {
        SpringApplication.run(PrivateSpaceApplication.class, args);
    }
}
