using NetTopologySuite.Geometries;

namespace Monam.Domain.Entities;

public class Road
{
    public int RoadId { get; set; }
    public int? Subtype { get; set; }
    public string? TypeMabar { get; set; }
    public string? PersianName { get; set; }
    public string? Name { get; set; }
    public double? Length { get; set; }
    public double? Width { get; set; }
    public string? OneWay { get; set; }
    public string? Direction { get; set; }
    public string? Description { get; set; }
    public long? RegionId { get; set; }
    public Geometry TheGeom { get; set; } = null!;
}
