using KairosPainting.API.Models;
using Microsoft.Extensions.Options;

namespace KairosPainting.API.Services;

public interface ITurnstileService
{
    Task<bool> VerifyCaptchaAsync(string token);
    Task<(bool IsValid, string? Error)> VerifyTokenAsync(string token);
}

public class TurnstileService : ITurnstileService
{
    private readonly HttpClient _httpClient;
    private readonly TurnstileSettings _settings;
    private readonly ILogger<TurnstileService> _logger;
    private const string VerifyUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

    public TurnstileService(HttpClient httpClient, IOptions<TurnstileSettings> settings, ILogger<TurnstileService> logger)
    {
        _httpClient = httpClient;
        _settings = settings.Value;
        _logger = logger;
    }

    public async Task<bool> VerifyCaptchaAsync(string token)
    {
        var (isValid, _) = await VerifyTokenAsync(token);
        return isValid;
    }

    public async Task<(bool IsValid, string? Error)> VerifyTokenAsync(string token)
    {
        try
        {
            if (string.IsNullOrEmpty(_settings.SecretKey))
            {
                _logger.LogWarning("Turnstile secret key not configured. Skipping verification.");
                return (true, null); // Allow if not configured
            }

            if (string.IsNullOrEmpty(token))
            {
                return (false, "Captcha token is required");
            }

            var request = new Dictionary<string, string>
            {
                { "secret", _settings.SecretKey },
                { "response", token }
            };

            var content = new FormUrlEncodedContent(request);
            var response = await _httpClient.PostAsync(VerifyUrl, content);

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError("Turnstile verification failed with status code {StatusCode}", response.StatusCode);
                return (false, "Captcha verification failed");
            }

            var responseString = await response.Content.ReadAsStringAsync();
            var result = System.Text.Json.JsonSerializer.Deserialize<TurnstileVerifyResponse>(responseString);

            if (result?.Success == true)
            {
                return (true, null);
            }

            _logger.LogWarning("Turnstile verification returned success=false. Errors: {Errors}", 
                string.Join(", ", result?.ErrorCodes ?? Array.Empty<string>()));
            
            return (false, "Captcha verification failed");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error verifying Turnstile token");
            return (false, "Captcha verification error");
        }
    }
}

public class TurnstileVerifyResponse
{
    public bool Success { get; set; }
    public string? ChallengeTs { get; set; }
    public string? Hostname { get; set; }
    public string[]? ErrorCodes { get; set; }
}
