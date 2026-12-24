package com.portfolio.privatespace.config;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.io.Console;

/**
 * Optional local utility to generate a BCrypt(12) hash without echoing the password.
 * Usage: mvn -q exec:java -Dexec.mainClass=com.portfolio.privatespace.config.PasswordHashTool
 */
public class PasswordHashTool {
    public static void main(String[] args) {
        Console console = System.console();
        if (console == null) {
            System.err.println("Run this tool from an interactive terminal to hide password input.");
            System.exit(1);
        }
        char[] password = console.readPassword("Enter new Private Space password (min 10 chars): ");
        if (password == null || password.length < 10) {
            System.err.println("Password must be at least 10 characters.");
            System.exit(1);
        }
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);
        System.out.println("BCrypt Hash:");
        System.out.println(encoder.encode(new String(password)));
        java.util.Arrays.fill(password, '\0');
    }
}
