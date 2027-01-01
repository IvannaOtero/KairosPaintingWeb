using Microsoft.AspNetCore.Mvc;
using KairosPainting.API.Models;
using KairosPainting.API.Services;
using KairosPainting.API.Validators;

namespace KairosPainting.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EstimateController : ControllerBase
{
    private readonly IEstimateService _estimateService;
    private readonly ITurnstileService _turnstileService;
    private readonly ITwilioService _twilioService;
    private readonly RateLimitService _rateLimitService;
    private readonly ILogger<EstimateController> _logger;

    public EstimateController(
        IEstimateService estimateService,
        ITurnstileService turnstileService,
        ITwilioService twilioService,
        RateLimitService rateLimitService,
        ILogger<EstimateController> logger)
    {
        _estimateService = estimateService;
        _turnstileService = turnstileService;
        _twilioService = twilioService;
        _rateLimitService = rateLimitService;
        _logger = logger;
    }

    /// <summary>
    /// Submit a painting estimate request
    /// </summary>
    [HttpPost("submit")]
    public async Task<IActionResult> SubmitEstimate([FromBody] EstimateRequest request)
    {
        try
        {
            var clientIp = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";

            // Check rate limiting
            if (_rateLimitService.IsRateLimited(clientIp))
            {
                _logger.LogWarning("Rate limit exceeded for IP: {ClientIp}", clientIp);
                return StatusCode(StatusCodes.Status429TooManyRequests, new ErrorResponse
                {
                    Error = "Too many requests. Please try again later.",
                    RetryAfter = 3600
                });
            }

            // Validate request
            var validator = new EstimateValidator();
            var validationResult = validator.Validate(request);

            if (!validationResult.IsValid)
            {
                var errors = validationResult.Errors
                    .GroupBy(e => e.PropertyName)
                    .ToDictionary(g => g.Key, g => g.First().ErrorMessage);

                return BadRequest(new ErrorResponse
                {
                    Error = "Validation failed",
                    Errors = errors
                });
            }

            // Verify Turnstile captcha
            if (string.IsNullOrEmpty(request.CaptchaToken))
            {
                return BadRequest(new ErrorResponse
                {
                    Error = "Captcha verification failed"
                });
            }

            var captchaValid = await _turnstileService.VerifyCaptchaAsync(request.CaptchaToken);
            if (!captchaValid)
            {
                _logger.LogWarning("Invalid captcha token from IP: {ClientIp}", clientIp);
                return BadRequest(new ErrorResponse
                {
                    Error = "Captcha verification failed"
                });
            }

            // Check for honeypot
            if (!string.IsNullOrEmpty(request.Website))
            {
                _logger.LogWarning("Honeypot field filled from IP: {ClientIp}", clientIp);
                return BadRequest(new ErrorResponse
                {
                    Error = "Invalid submission"
                });
            }

            // Process estimate
            var response = await _estimateService.ProcessEstimateAsync(request);

            // Send SMS notification
            await _twilioService.SendEstimateNotificationAsync(request);

            _logger.LogInformation("Estimate submitted successfully. Request ID: {RequestId}", response.Id);

            return Ok(response);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error processing estimate request");
            return StatusCode(StatusCodes.Status500InternalServerError, new ErrorResponse
            {
                Error = "An error occurred while processing your request"
            });
        }
    }

    /// <summary>
    /// Health check endpoint
    /// </summary>
    [HttpGet("health")]
    public IActionResult Health()
    {
        return Ok(new { status = "healthy", timestamp = DateTime.UtcNow });
    }
}
