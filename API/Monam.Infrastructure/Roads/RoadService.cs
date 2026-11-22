using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using NetTopologySuite.IO;
using Monam.Application.Roads.Interfaces;
using Monam.Infrastructure.Data;

namespace Monam.Infrastructure.Roads;

public class RoadService : IRoadService
{
    private readonly MonamDbContext _context;

    public RoadService(MonamDbContext context)
    {
        _context = context;
    }

    public async Task<string> GetRoadsGeoJsonAsync(
        CancellationToken cancellationToken)
    {
        // خواندن جاده‌ها از دیتابیس
        var roads = await _context.Roads
            .AsNoTracking()
            .ToListAsync(cancellationToken);

        var geoJsonWriter = new GeoJsonWriter();

        var features = new List<object>();

        foreach (var road in roads)
        {
            // تبدیل هندسه جاده به GeoJSON
            var geometryJson = JsonDocument.Parse(
                geoJsonWriter.Write(road.TheGeom)
            );

            features.Add(new
            {
                type = "Feature",

                geometry = geometryJson.RootElement.Clone(),

                properties = new
                {
                    road_id = road.RoadId,
                    subtype = road.Subtype,
                    type_mabar = road.TypeMabar,
                    persianname = road.PersianName,
                    name = road.Name,
                    length = road.Length,
                    width = road.Width,
                    one_way = road.OneWay,
                    direction = road.Direction,
                    description = road.Description,
                    region_id = road.RegionId
                }
            });

            geometryJson.Dispose();
        }

        // ساخت خروجی FeatureCollection
        var result = new
        {
            type = "FeatureCollection",
            features = features
        };

        return JsonSerializer.Serialize(result);
    }
}
