using System.ComponentModel.DataAnnotations;

namespace SuperFTPServers.Models;

public class EnquiryFormViewModel
{
    public string FormId { get; set; } = string.Empty;
    public string SourceTag { get; set; } = string.Empty;
    public string Heading { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string SubmitButtonText { get; set; } = "Submit Enquiry";
    public bool CompanyRequired { get; set; }
    public string StripClass { get; set; } = "strip-white";
    public List<PlanModel> Plans { get; set; } = new();
}

public class EnquirySubmissionInput
{
    [Required(ErrorMessage = "Source tag is required.")]
    public string SourceTag { get; set; } = string.Empty;

    public string PageUrl { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your full name.")]
    [StringLength(120)]
    public string FullName { get; set; } = string.Empty;

    [StringLength(150)]
    public string? CompanyName { get; set; }

    [Required(ErrorMessage = "Please enter your business email.")]
    [EmailAddress(ErrorMessage = "Please enter a valid email address.")]
    [StringLength(180)]
    public string BusinessEmail { get; set; } = string.Empty;

    [Required(ErrorMessage = "Please enter your phone number.")]
    [StringLength(40)]
    public string PhoneNumber { get; set; } = string.Empty;

    // SFTP fields
    public string? SelectedPackage { get; set; }
    public string? ExpectedStorage { get; set; }
    public string? ExpectedBandwidth { get; set; }
    public string? MaximumFileSize { get; set; }
    public string? NumberOfUsers { get; set; }

    // Server Management fields
    public string? CurrentServerEnvironment { get; set; }
    public string? ManagementSupportLevel { get; set; }
    public string? ManagementAssistanceRequired { get; set; }

    // Server Migration fields
    public string? CurrentSftpProvider { get; set; }
    public string? ApproximateDataSize { get; set; }
    public string? ApproximateFileCount { get; set; }
    public string? PreferredMigrationDate { get; set; }

    // Contact fields
    public string? ServiceRequired { get; set; }
    public string? PackageOfInterest { get; set; }

    [Required(ErrorMessage = "Please enter your requirements or message.")]
    [StringLength(4000)]
    public string Requirements { get; set; } = string.Empty;

    public bool Consent { get; set; }
}

public class EnquirySubmissionRecord
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N");
    public string SourceTag { get; set; } = string.Empty;
    public string PageUrl { get; set; } = string.Empty;
    public DateTimeOffset SubmittedAtUtc { get; set; } = DateTimeOffset.UtcNow;
    public string Consent { get; set; } = "No";

    public string FullName { get; set; } = string.Empty;
    public string? CompanyName { get; set; }
    public string BusinessEmail { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;

    public string? SelectedPackage { get; set; }
    public string? ExpectedStorage { get; set; }
    public string? ExpectedBandwidth { get; set; }
    public string? MaximumFileSize { get; set; }
    public string? NumberOfUsers { get; set; }

    public string? CurrentServerEnvironment { get; set; }
    public string? ManagementSupportLevel { get; set; }
    public string? ManagementAssistanceRequired { get; set; }

    public string? CurrentSftpProvider { get; set; }
    public string? ApproximateDataSize { get; set; }
    public string? ApproximateFileCount { get; set; }
    public string? PreferredMigrationDate { get; set; }

    public string? ServiceRequired { get; set; }
    public string? PackageOfInterest { get; set; }

    public string Requirements { get; set; } = string.Empty;
}
