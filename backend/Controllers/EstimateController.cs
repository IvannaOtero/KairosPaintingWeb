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
    private readonly ILogger<EstimateController> _logger;

    public EstimateController(
        IEstimateService estimateService,
        ITurnstileService turnstileService,
        ILogger<EstimateController> logger)
    {
        _estimateService = estimateService;
        _turnstileService = turnstileService;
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

            // Verify Turnstile captcha (skipped when no secret key is configured)
            var captchaValid = await _turnstileService.VerifyCaptchaAsync(request.CaptchaToken ?? string.Empty);
            if (!captchaValid)
            {
                _logger.LogWarning("Invalid captcha token from IP: {ClientIp}", clientIp);
                return StatusCode(StatusCodes.Status403Forbidden, new ErrorResponse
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

            // Process estimate (sends the SMS notification)
            var response = await _estimateService.ProcessEstimateAsync(request);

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
