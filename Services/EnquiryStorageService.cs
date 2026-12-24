using System.Text.Json;
using System.Text.Json.Serialization;
using SuperFTPServers.Models;

namespace SuperFTPServers.Services;

public class EnquiryStorageService
{
    private readonly string _storageFilePath;
    private static readonly SemaphoreSlim FileLock = new(1, 1);
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
    };

    public EnquiryStorageService(IWebHostEnvironment env)
    {
        var dataDir = Path.Combine(env.ContentRootPath, "App_Data");
        Directory.CreateDirectory(dataDir);
        _storageFilePath = Path.Combine(dataDir, "enquiries.json");
    }

    public async Task<EnquirySubmissionRecord> SaveAsync(EnquirySubmissionInput input)
    {
        var record = new EnquirySubmissionRecord
        {
            SourceTag = input.SourceTag.Trim(),
            PageUrl = string.IsNullOrWhiteSpace(input.PageUrl) ? "/" : input.PageUrl.Trim(),
            SubmittedAtUtc = DateTimeOffset.UtcNow,
            Consent = input.Consent ? "Yes" : "No",
            FullName = input.FullName.Trim(),
            CompanyName = NullIfEmpty(input.CompanyName),
            BusinessEmail = NullIfEmpty(input.BusinessEmail),
            PhoneNumber = input.PhoneNumber.Trim(),
            SelectedPackage = NullIfEmpty(input.SelectedPackage),
            ExpectedStorage = NullIfEmpty(input.ExpectedStorage),
            ExpectedBandwidth = NullIfEmpty(input.ExpectedBandwidth),
            MaximumFileSize = NullIfEmpty(input.MaximumFileSize),
            NumberOfUsers = NullIfEmpty(input.NumberOfUsers),
            CurrentServerEnvironment = NullIfEmpty(input.CurrentServerEnvironment),
            ManagementSupportLevel = NullIfEmpty(input.ManagementSupportLevel),
            ManagementAssistanceRequired = NullIfEmpty(input.ManagementAssistanceRequired),
            CurrentSftpProvider = NullIfEmpty(input.CurrentSftpProvider),
            ApproximateDataSize = NullIfEmpty(input.ApproximateDataSize),
            ApproximateFileCount = NullIfEmpty(input.ApproximateFileCount),
            PreferredMigrationDate = NullIfEmpty(input.PreferredMigrationDate),
            ServiceRequired = NullIfEmpty(input.ServiceRequired),
            PackageOfInterest = NullIfEmpty(input.PackageOfInterest),
            Requirements = input.Requirements.Trim()
        };

        await FileLock.WaitAsync();
        try
        {
            List<EnquirySubmissionRecord> existing = new();
            if (File.Exists(_storageFilePath))
            {
                var content = await File.ReadAllTextAsync(_storageFilePath);
                if (!string.IsNullOrWhiteSpace(content))
                {
                    existing = JsonSerializer.Deserialize<List<EnquirySubmissionRecord>>(content) ?? new();
                }
            }

            existing.Add(record);
            var updatedJson = JsonSerializer.Serialize(existing, JsonOptions);
            await File.WriteAllTextAsync(_storageFilePath, updatedJson);
        }
        finally
        {
            FileLock.Release();
        }

        return record;
    }

    private static string? NullIfEmpty(string? value) =>
        string.IsNullOrWhiteSpace(value) ? null : value.Trim();
}
