
using Auth.Domain.Entities;
using Auth.Application.Settings;
using MediatR;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Auth.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddMediatR(options =>
        {
            options.RegisterServicesFromAssembly(
                typeof(DependencyInjection).Assembly);
        });

        services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

        services.Configure<JwtSettings>(
            configuration.GetSection("Jwt"));

        return services;
    }
}
