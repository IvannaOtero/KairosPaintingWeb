using KairosPainting.API.Models;
using KairosPainting.API.Validators;

namespace KairosPainting.API.Services;

public interface IEstimateService
{
    Task<EstimateResponse> ProcessEstimateAsync(EstimateRequest request);
}

public class EstimateService : IEstimateService
{
    private readonly ITwilioService _twilioService;
    private readonly ILogger<EstimateService> _logger;

    public EstimateService(
        ITwilioService twilioService,
        ILogger<EstimateService> logger)
    {
        _twilioService = twilioService;
        _logger = logger;
    }

    public async Task<EstimateResponse> ProcessEstimateAsync(EstimateRequest request)
    {
        try
        {
            // Send SMS notification
            await _twilioService.SendEstimateSmsAsync(request);

            // Log the successful submission
            _logger.LogInformation(
                "Estimate request processed successfully. Name: {Name}, Service: {Service}, Location: {Location}",
                request.Name, request.Service, request.Location);

            // Return success response
            return new EstimateResponse
            {
                Id = Guid.NewGuid().ToString(),
                Message = "Estimate request received successfully. We will contact you shortly.",
                EstimatedResponseTime = "24 hours",
                CreatedAt = DateTime.UtcNow
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Unexpected error processing estimate request");
            throw;
        }
    }
}
