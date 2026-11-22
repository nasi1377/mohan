using Microsoft.EntityFrameworkCore;
using Monam.Infrastructure.Data;
using Monam.Application.Roads.Interfaces;
using Monam.Infrastructure.Roads;

var builder = WebApplication.CreateBuilder(args);

var connectionString =
    builder.Configuration.GetConnectionString("Monam");

// اتصال به PostGIS
builder.Services.AddDbContext<MonamDbContext>(options =>
    options.UseNpgsql(
        connectionString,
        npgsqlOptions => npgsqlOptions.UseNetTopologySuite()
    )
);

// ثبت سرویس جاده‌ها
builder.Services.AddScoped<IRoadService, RoadService>();
builder.Services.AddControllers();
builder.Services.AddOpenApi();

var app = builder.Build();
app.MapControllers();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapGet("/", () => "MONAM API is running");

app.Run();
