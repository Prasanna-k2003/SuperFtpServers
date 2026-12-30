using Microsoft.AspNetCore.Mvc;
using SuperFTPServers.Models;
using SuperFTPServers.Services;

namespace SuperFTPServers.Controllers;

[Route("enquiry")]
public class EnquiryController : Controller
{
    private readonly EnquiryStorageService _storage;
    private readonly IConfiguration _configuration;
    private readonly ILogger<EnquiryController> _logger;

    public EnquiryController(
        EnquiryStorageService storage,
        IConfiguration configuration,
        ILogger<EnquiryController> logger)
    {
        _storage = storage;
        _configuration = configuration;
        _logger = logger;
    }

    [HttpPost("submit")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Submit([FromForm] EnquirySubmissionInput input)
    {
        if (!ModelState.IsValid)
        {
            var errors = ModelState
                .Where(kvp => kvp.Value?.Errors.Count > 0)
                .ToDictionary(
                    kvp => kvp.Key,
                    kvp => kvp.Value!.Errors.Select(e => e.ErrorMessage).ToArray()
                );

            if (IsAjaxRequest())
            {
                return BadRequest(new { success = false, errors });
            }

            TempData["EnquiryError"] = "Please check the required fields and try again.";
            return Redirect(GetSafeReturnUrl(input.PageUrl));
        }

        var record = await _storage.SaveAsync(input);
        var recipientEmail = _configuration["EnquirySettings:RecipientEmail"];

        _logger.LogInformation(
            "Enquiry {EnquiryId} ({SourceTag}) received and routed to recipient {RecipientEmail}.",
            record.Id,
            record.SourceTag,
            recipientEmail);

        if (IsAjaxRequest())
        {
            return Ok(new
            {
                success = true,
                id = record.Id,
                sourceTag = record.SourceTag,
                consent = record.Consent,
                message = "Thank you. Your enquiry has been received and our team will review it shortly."
            });
        }

        TempData["EnquirySuccess"] = "Thank you. Your enquiry has been received and our team will review it shortly.";
        return Redirect(GetSafeReturnUrl(input.PageUrl));
    }

    private bool IsAjaxRequest()
    {
        return string.Equals(Request.Headers["X-Requested-With"], "XMLHttpRequest", StringComparison.OrdinalIgnoreCase)
            || Request.Headers.Accept.Any(a => a != null && a.Contains("application/json", StringComparison.OrdinalIgnoreCase));
    }

    private static string GetSafeReturnUrl(string? pageUrl)
    {
        if (string.IsNullOrWhiteSpace(pageUrl) || !pageUrl.StartsWith('/'))
        {
            return "/";
        }
        return pageUrl;
    }
}
