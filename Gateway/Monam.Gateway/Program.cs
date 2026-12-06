var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("MonamCors", policy =>
    {
        policy
.WithOrigins(
    "http://localhost:4200",
    "http://localhost:5173",
    "http://127.0.0.1:8081"
)          .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services
    .AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"));

var app = builder.Build();

app.UseCors("MonamCors");

app.MapReverseProxy();

app.MapGet("/", () => "MONAM Gateway is running");

app.Run();
