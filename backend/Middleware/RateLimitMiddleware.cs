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

    private string GetClientIpAddress(HttpContext context)
    {
        // Check for X-Forwarded-For header (behind proxy)
        if (context.Request.Headers.TryGetValue("X-Forwarded-For", out var forwarded))
        {
            return forwarded.ToString().Split(',')[0].Trim();
        }

        // Check for X-Real-IP header
        if (context.Request.Headers.TryGetValue("X-Real-IP", out var realIp))
        {
            return realIp.ToString();
        }

        // Fall back to connection remote IP
        return context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
    }
}
