using System.Collections.Concurrent;

namespace KairosPainting.API.Services;

public class RateLimitService
{
    private readonly ConcurrentDictionary<string, List<DateTime>> _requestTracker = 
        new();
    private readonly int _maxRequests = 5;
    private readonly TimeSpan _timeWindow = TimeSpan.FromMinutes(1);
    private readonly object _lock = new();

    public bool IsAllowed(string clientId)
    {
        var now = DateTime.UtcNow;

        lock (_lock)
        {
            var requests = _requestTracker.GetOrAdd(clientId, _ => new List<DateTime>());

            // Remove old requests outside the time window
            requests.RemoveAll(t => now - t > _timeWindow);

            if (requests.Count >= _maxRequests)
            {
                return false;
            }

            requests.Add(now);
            return true;
        }
    }

    public int GetRemainingRequests(string clientId)
    {
        var now = DateTime.UtcNow;

        lock (_lock)
        {
            if (!_requestTracker.TryGetValue(clientId, out var requests))
            {
                return _maxRequests;
            }

            requests.RemoveAll(t => now - t > _timeWindow);
            return Math.Max(0, _maxRequests - requests.Count);
        }
    }

    public int GetRetryAfterSeconds(string clientId)
    {
        var now = DateTime.UtcNow;

        lock (_lock)
        {
            if (!_requestTracker.TryGetValue(clientId, out var requests))
            {
                return 0;
            }

            requests.RemoveAll(t => now - t > _timeWindow);

            if (requests.Count == 0)
            {
                return 0;
            }

            var oldestRequest = requests.First();
            var secondsUntilExpiry = (int)Math.Ceiling((_timeWindow - (now - oldestRequest)).TotalSeconds);

            return Math.Max(1, secondsUntilExpiry);
        }
    }
}
