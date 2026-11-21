package com.dreamgifting.config;

import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public record AppProperties(Jwt jwt, boolean cookieSecure, List<String> corsOrigins) {
    public record Jwt(String secret, long accessTtlMinutes, long refreshTtlDays) {}
}
