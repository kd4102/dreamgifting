package com.dreamgifting.auth;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.Cookie;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

@SpringBootTest(properties = {"app.jwt.secret=test-secret-test-secret-test-secret-1234", "app.cookie-secure=false"})
@AutoConfigureMockMvc
@Testcontainers
class AuthFlowTest {

    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;

    private MvcResult register(String email) throws Exception {
        String body = """
            {"email":"%s","password":"a-long-password","fullName":"Priya Sharma"}""".formatted(email);
        return mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(body)).andReturn();
    }

    private static String email() { return UUID.randomUUID() + "@example.com"; }

    @Test
    void registerThenReadProfile() throws Exception {
        MvcResult r = register(email());
        assertThat(r.getResponse().getStatus()).isEqualTo(201);
        assertThat(r.getResponse().getCookie("dg_refresh")).isNotNull();
        assertThat(r.getResponse().getCookie("dg_refresh").isHttpOnly()).isTrue();
        String token = json.readTree(r.getResponse().getContentAsString()).get("accessToken").asText();
        mvc.perform(get("/api/users/me").header("Authorization", "Bearer " + token)).andExpect(status().isOk());
    }

    @Test
    void duplicateEmailIsRejected() throws Exception {
        String email = email();
        register(email);
        assertThat(register(email.toUpperCase()).getResponse().getStatus()).isEqualTo(409);
    }

    @Test
    void wrongPasswordIsRejected() throws Exception {
        String email = email();
        register(email);
        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"" + email + "\",\"password\":\"wrong-password\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void protectedEndpointNeedsToken() throws Exception {
        mvc.perform(get("/api/users/me")).andExpect(status().isUnauthorized());
    }

    @Test
    void refreshRotatesAndReuseRevokesEverything() throws Exception {
        Cookie first = register(email()).getResponse().getCookie("dg_refresh");
        MvcResult rotated = mvc.perform(post("/api/auth/refresh").cookie(first)).andExpect(status().isOk()).andReturn();
        Cookie second = rotated.getResponse().getCookie("dg_refresh");
        assertThat(second.getValue()).isNotEqualTo(first.getValue());

        mvc.perform(post("/api/auth/refresh").cookie(first)).andExpect(status().isUnauthorized()); // reuse detected
        mvc.perform(post("/api/auth/refresh").cookie(second)).andExpect(status().isUnauthorized()); // family revoked
    }
}
