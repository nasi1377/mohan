using Microsoft.AspNetCore.Mvc;
using Monam.Application.Roads.Interfaces;

namespace Monam.API.Controllers;

[ApiController]
[Route("v1/monam/roads")]
public class RoadsController : ControllerBase
{
    private readonly IRoadService _roadService;

    public RoadsController(IRoadService roadService)
    {
        _roadService = roadService;
    }

    [HttpGet]
    [Produces("application/geo+json")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetRoads(
        CancellationToken cancellationToken)
    {
        var geoJson = await _roadService.GetRoadsGeoJsonAsync(
            cancellationToken);

        return Content(geoJson, "application/geo+json");
    }
}
