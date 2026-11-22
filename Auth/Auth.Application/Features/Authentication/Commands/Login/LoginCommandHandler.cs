
using Auth.Application.Features.Authentication.DTOs;
using Auth.Application.Interfaces;
using Auth.Domain.Entities;
using MediatR;
using Microsoft.AspNetCore.Identity;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Auth.Application.Features.Authentication.Commands.Login;

public class LoginCommandHandler
    : IRequestHandler<LoginCommand, LoginResponse>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher<User> _passwordHasher;
    private readonly IJwtTokenService _jwtTokenService;

    public LoginCommandHandler(
        IUserRepository userRepository,
        IPasswordHasher<User> passwordHasher,
        IJwtTokenService jwtTokenService)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _jwtTokenService = jwtTokenService;
    }

    public async Task<LoginResponse> Handle(
        LoginCommand request,
        CancellationToken cancellationToken)
    {
        // 1. Find user
        var user = await _userRepository.GetByUsernameAsync(
            request.Username,
            cancellationToken);

if (user is null || user.IsActive != true)        {
            throw new UnauthorizedAccessException(
                "Invalid username or password.");
        }

        // 2. Check password
        if (string.IsNullOrWhiteSpace(user.PasswordCredential))
        {
            throw new UnauthorizedAccessException(
                "Password reset is required.");
        }

        var verificationResult =
            _passwordHasher.VerifyHashedPassword(
                user,
                user.PasswordCredential,
                request.Password);

        if (verificationResult == PasswordVerificationResult.Failed)
        {
            throw new UnauthorizedAccessException(
                "Invalid username or password.");
        }

        // 3. Rehash password if needed
        if (verificationResult ==
            PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordCredential =
                _passwordHasher.HashPassword(user, request.Password);

            await _userRepository.UpdateAsync(
                user,
                cancellationToken);
        }

        // 4. Generate JWT
        var accessToken = _jwtTokenService.GenerateToken(user);

        // 5. Return login response
        return new LoginResponse(
            accessToken,
            user.Username,
            DateTime.UtcNow.AddHours(2));
    }
}
