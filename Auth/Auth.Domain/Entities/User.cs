
namespace Auth.Domain.Entities;

public class User
{
    public int Id { get; set; }

    public string? Username { get; set; }

    public string? PasswordCredential { get; set; }

    public bool? IsActive { get; set; }

    public int? CustomerId { get; set; }
}
