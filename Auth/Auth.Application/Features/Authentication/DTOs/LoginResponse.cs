using System;

namespace Auth.Application.Features.Authentication.DTOs;

public record LoginResponse(
    string AccessToken,
    string Username,
    DateTime ExpiresAt
);
