using KairosPainting.API.Models;
using KairosPainting.API.Services;

namespace KairosPainting.API.Middleware;

public class RateLimitMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<RateLimitMiddleware> _logger;

    public RateLimitMiddleware(RequestDelegate next, ILogger<RateLimitMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context, RateLimitService rateLimitService)
    {
        // Only apply rate limiting to estimate endpoint
        if (context.Request.Path.StartsWithSegments("/api/estimate") && 
            context.Request.Method == "POST")
        {
            var clientIp = GetClientIpAddress(context);

            // Consume a slot first so the remaining count reflects this request
            var allowed = rateLimitService.IsAllowed(clientIp);
            var remaining = rateLimitService.GetRemainingRequests(clientIp);

            context.Response.Headers["X-RateLimit-Limit"] = "5";
            context.Response.Headers["X-RateLimit-Remaining"] = remaining.ToString();

            if (!allowed)
            {
                var retryAfter = rateLimitService.GetRetryAfterSeconds(clientIp);
                context.Response.Headers["Retry-After"] = retryAfter.ToString();
                context.Response.StatusCode = StatusCodes.Status429TooManyRequests;

                var errorResponse = new ErrorResponse
                {
                    Error = "Too many requests. Please try again later.",
                    RetryAfter = retryAfter
                };

                await context.Response.WriteAsJsonAsync(errorResponse);
                return;
            }
        }

        await _next(context);
    }

    // Uses the socket address only. Forwarded headers are client-controlled and
    // would let callers rotate IPs to bypass the limit. Behind a reverse proxy,
    // enable ASP.NET forwarded-headers handling so RemoteIpAddress is the real client.
    private static string GetClientIpAddress(HttpContext context)
    {
        return context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
    }
}
