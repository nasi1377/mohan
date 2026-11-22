using System.Threading;
using System.Threading.Tasks;

namespace Monam.Application.Roads.Interfaces;

public interface IRoadService
{
    Task<string> GetRoadsGeoJsonAsync(
        CancellationToken cancellationToken);
}
