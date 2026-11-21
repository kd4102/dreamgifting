package com.dreamgifting.auth;

import com.dreamgifting.auth.AuthDtos.LoginRequest;
import com.dreamgifting.auth.AuthDtos.RegisterRequest;
import com.dreamgifting.config.AppProperties;
import com.dreamgifting.exception.ApiException;
import com.dreamgifting.security.JwtService;
import com.dreamgifting.user.User;
import com.dreamgifting.user.UserDto;
import com.dreamgifting.user.UserRepository;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    public record Session(String accessToken, long expiresInSeconds, UserDto user, String refreshToken) {}

    private static final SecureRandom RANDOM = new SecureRandom();

    private final UserRepository users;
    private final RefreshTokenRepository refreshTokens;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final Duration refreshTtl;

    public AuthService(UserRepository users, RefreshTokenRepository refreshTokens, PasswordEncoder encoder,
                       JwtService jwt, AppProperties props) {
        this.users = users;
        this.refreshTokens = refreshTokens;
        this.encoder = encoder;
        this.jwt = jwt;
        this.refreshTtl = Duration.ofDays(props.jwt().refreshTtlDays());
    }

    @Transactional
    public Session register(RegisterRequest req) {
        String email = req.email().trim().toLowerCase();
        if (users.existsByEmailIgnoreCase(email)) {
            throw emailTaken();
        }
        try {
            User user = users.saveAndFlush(new User(email, encoder.encode(req.password()), req.fullName().trim()));
            return startSession(user);
        } catch (DataIntegrityViolationException e) {
            throw emailTaken(); // lost a race with a concurrent registration
        }
    }

    @Transactional
    public Session login(LoginRequest req) {
        User user = users.findByEmailIgnoreCase(req.email().trim()).orElse(null);
        if (user == null || !user.isEnabled() || !encoder.matches(req.password(), user.getPasswordHash())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS", "Email or password is incorrect.");
        }
        return startSession(user);
    }

    /** Rotates the refresh token. Presenting an already-used token revokes every session for that user. */
    @Transactional(noRollbackFor = ApiException.class)
    public Session refresh(String rawToken) {
        if (rawToken == null || rawToken.isBlank()) throw sessionExpired();
        RefreshToken stored = refreshTokens.findByTokenHash(hash(rawToken)).orElseThrow(AuthService::sessionExpired);
        if (stored.isRevoked()) {
            refreshTokens.revokeAllForUser(stored.getUser().getId());
            throw sessionExpired();
        }
        if (stored.isExpired() || !stored.getUser().isEnabled()) throw sessionExpired();
        stored.revoke();
        return startSession(stored.getUser());
    }

    @Transactional
    public void logout(String rawToken) {
        if (rawToken == null || rawToken.isBlank()) return;
        refreshTokens.findByTokenHash(hash(rawToken)).ifPresent(RefreshToken::revoke);
    }

    private Session startSession(User user) {
        byte[] bytes = new byte[32];
        RANDOM.nextBytes(bytes);
        String raw = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        refreshTokens.save(new RefreshToken(user, hash(raw), Instant.now().plus(refreshTtl)));
        return new Session(jwt.issueAccessToken(user), jwt.accessTtlSeconds(), UserDto.from(user), raw);
    }

    private static String hash(String raw) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(raw.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    private static ApiException emailTaken() {
        return new ApiException(HttpStatus.CONFLICT, "EMAIL_TAKEN", "An account with this email already exists.");
    }

    private static ApiException sessionExpired() {
        return new ApiException(HttpStatus.UNAUTHORIZED, "SESSION_EXPIRED", "Your session has ended. Sign in again.");
    }
}
