using MediatR;
using Auth.Application.Features.Authentication.DTOs;

namespace Auth.Application.Features.Authentication.Commands.Login;

public record LoginCommand(
	string Username,
	string Password
) : IRequest<LoginResponse>;
