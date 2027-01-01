using KairosPainting.API.Models;
using Microsoft.Extensions.Options;
using Twilio;
using Twilio.Rest.Api.V2010.Account;
using Twilio.Types;

namespace KairosPainting.API.Services;

public interface ITwilioService
{
    Task SendEstimateNotificationAsync(EstimateRequest request);
    Task<(bool Success, string? Error)> SendEstimateSmsAsync(EstimateRequest request);
}

public class TwilioService : ITwilioService
{
    private readonly TwilioSettings _settings;
    private readonly ILogger<TwilioService> _logger;

    public TwilioService(IOptions<TwilioSettings> settings, ILogger<TwilioService> logger)
    {
        _settings = settings.Value;
        _logger = logger;
    }

    public async Task SendEstimateNotificationAsync(EstimateRequest request)
    {
        await SendEstimateSmsAsync(request);
    }

    public async Task<(bool Success, string? Error)> SendEstimateSmsAsync(EstimateRequest request)
    {
        try
        {
            // Check if Twilio is configured
            if (string.IsNullOrEmpty(_settings.AccountSid) || 
                string.IsNullOrEmpty(_settings.AuthToken) || 
                string.IsNullOrEmpty(_settings.PhoneNumber))
            {
                _logger.LogWarning("Twilio not configured. SMS not sent.");
                return (true, null); // Don't fail the request if SMS isn't configured
            }

            // Initialize Twilio client
            TwilioClient.Init(_settings.AccountSid, _settings.AuthToken);

            // Build SMS message
            var message = BuildEstimateMessage(request);

            // Send SMS
            var sms = await MessageResource.CreateAsync(
                to: new PhoneNumber(_settings.RecipientNumber),
                from: new PhoneNumber(_settings.PhoneNumber),
                body: message
            );

            _logger.LogInformation("SMS sent successfully. SID: {MessageSid}", sms.Sid);
            return (true, null);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error sending SMS for estimate request");
            return (false, "Failed to send notification SMS");
        }
    }

    private string BuildEstimateMessage(EstimateRequest request)
    {
        var serviceDisplay = request.Service switch
        {
            "interior" => "Interior Painting",
            "exterior" => "Exterior Painting",
            "residential" => "Residential Painting",
            "commercial" => "Commercial Painting",
            "surface-prep" => "Surface Preparation",
            "drywall" => "Drywall",
            "other" => request.CustomService ?? "Custom Service",
            _ => request.Service
        };

        var projectType = request.ProjectType == "residential" ? "Residential" : "Commercial";
        var contact = request.PreferredContact ?? "phone";

        return $@"New Estimate Request:
Name: {request.Name}
{(string.IsNullOrEmpty(request.CompanyName) ? "" : $"Company: {request.CompanyName}\n")}Service: {serviceDisplay}
Phone: {request.Phone}
Location: {request.Location}
Project Type: {projectType}
Preferred Contact: {contact}
{(string.IsNullOrEmpty(request.AdditionalNotes) ? "" : $"Notes: {request.AdditionalNotes}\n")}
Timestamp: {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss} UTC";
    }
}
