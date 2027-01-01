using System.Text.RegularExpressions;
using KairosPainting.API.Models;
using FluentValidation;

namespace KairosPainting.API.Validators;

public class EstimateValidator : AbstractValidator<EstimateRequest>
{
    private static readonly string[] AllowedServices = 
    {
        "interior", "exterior", "residential", "commercial", 
        "surface-prep", "drywall", "other"
    };

    private static readonly string[] AllowedLocations = 
    {
        "Spanaway", "Puyallup", "Graham", "Tacoma", 
        "Renton", "Auburn", "University Place"
    };

    private static readonly string[] AllowedProjectTypes = 
    {
        "residential", "commercial"
    };

    private static readonly string[] AllowedContactMethods = 
    {
        "phone", "sms", "both"
    };

    public EstimateValidator()
    {
        // Honeypot check
        RuleFor(x => x.Website)
            .Empty()
            .WithMessage("Invalid form submission detected");

        // Name validation
        RuleFor(x => x.Name)
            .NotEmpty()
            .WithMessage("Name is required")
            .Length(2, 100)
            .WithMessage("Name must be between 2 and 100 characters")
            .Matches(@"^[a-zA-Z\s\-']+$")
            .WithMessage("Name contains invalid characters");

        // Service validation
        RuleFor(x => x.Service)
            .NotEmpty()
            .WithMessage("Service is required")
            .Must(s => s != null && AllowedServices.Contains(s.ToLower()))
            .WithMessage("Invalid service selected");

        // Custom service validation
        RuleFor(x => x.CustomService)
            .NotEmpty()
            .WithMessage("Service description is required when 'Other' is selected")
            .When(x => x.Service?.ToLower() == "other");

        // Phone validation
        RuleFor(x => x.Phone)
            .NotEmpty()
            .WithMessage("Phone number is required")
            .Must(p => p != null && Regex.Replace(p, @"\D", "").Length >= 10)
            .WithMessage("Phone number must have at least 10 digits");

        // Location validation
        RuleFor(x => x.Location)
            .NotEmpty()
            .WithMessage("Location is required")
            .Must(l => l != null && AllowedLocations.Contains(l))
            .WithMessage("Invalid location selected");

        // Project type validation
        RuleFor(x => x.ProjectType)
            .NotEmpty()
            .WithMessage("Project type is required")
            .Must(pt => pt != null && AllowedProjectTypes.Contains(pt.ToLower()))
            .WithMessage("Invalid project type selected");

        // Preferred contact validation
        RuleFor(x => x.PreferredContact)
            .Must(pc => string.IsNullOrEmpty(pc) || AllowedContactMethods.Contains(pc.ToLower()))
            .WithMessage("Invalid contact method selected")
            .When(x => !string.IsNullOrEmpty(x.PreferredContact));
    }
}
