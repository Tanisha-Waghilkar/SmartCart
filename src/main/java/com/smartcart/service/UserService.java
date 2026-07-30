package com.smartcart.service;

import com.smartcart.dto.LoginRequest;
import com.smartcart.dto.AuthResponse;
import com.smartcart.dto.RegisterRequest;

public interface UserService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

}