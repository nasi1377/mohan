
using Auth.Domain.Entities;
using System.Threading;
using System.Threading.Tasks;

namespace Auth.Application.Interfaces;

public interface IUserRepository
{
    Task<User?> GetByUsernameAsync(
        string username,
        CancellationToken cancellationToken);

    Task UpdateAsync(
        User user,
        CancellationToken cancellationToken);
}
