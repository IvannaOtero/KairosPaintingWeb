namespace KairosPainting.API.Models;

public class EstimateRequest
{
    public string Name { get; set; } = string.Empty;
    public string? CompanyName { get; set; }
    public string Service { get; set; } = string.Empty;
    public string? CustomService { get; set; }
    public string Phone { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
    public string ProjectType { get; set; } = string.Empty; // residential or commercial
    public string? PreferredContact { get; set; } = "phone"; // phone, sms, both
    public string? AdditionalNotes { get; set; }
    public string? Website { get; set; } // Honeypot field
    public string? CaptchaToken { get; set; }
}

public class EstimateResponse
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Message { get; set; } = string.Empty;
    public string EstimatedResponseTime { get; set; } = "24 hours";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class ErrorResponse
{
    public string Error { get; set; } = string.Empty;
    public Dictionary<string, string>? Errors { get; set; }
    public int? RetryAfter { get; set; }
}

public class TwilioSettings
{
    public string AccountSid { get; set; } = string.Empty;
    public string AuthToken { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string RecipientNumber { get; set; } = "(253) 571-8426";
}

public class TurnstileSettings
{
    public string SecretKey { get; set; } = string.Empty;
}
