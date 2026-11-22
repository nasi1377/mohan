using Microsoft.EntityFrameworkCore;
using Monam.Domain.Entities;

namespace Monam.Infrastructure.Data;

public class MonamDbContext : DbContext
{
    public MonamDbContext(DbContextOptions<MonamDbContext> options)
        : base(options)
    {
    }

    public DbSet<Road> Roads => Set<Road>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Road>(entity =>
        {
            entity.ToTable("roads", "common_spatial");
            entity.HasKey(r => r.RoadId);

            entity.Property(r => r.RoadId).HasColumnName("road_id");
            entity.Property(r => r.Subtype).HasColumnName("subtype");
            entity.Property(r => r.PersianName).HasColumnName("persianname");
            entity.Property(r => r.Name).HasColumnName("name_");
            entity.Property(r => r.TypeMabar).HasColumnName("type_mabar");
            entity.Property(r => r.Length).HasColumnName("length");
            entity.Property(r => r.Width).HasColumnName("width");
            entity.Property(r => r.OneWay).HasColumnName("one_way");
            entity.Property(r => r.Direction).HasColumnName("direction");
            entity.Property(r => r.Description).HasColumnName("description");
            entity.Property(r => r.RegionId).HasColumnName("region_id");

            entity.Property(r => r.TheGeom)
                .HasColumnName("the_geom")
                .HasColumnType("geometry(MultiLineString,4326)");
        });
    }
}
