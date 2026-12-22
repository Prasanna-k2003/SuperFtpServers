using Microsoft.AspNetCore.Mvc;
using SuperFTPServers.Services;

namespace SuperFTPServers.Controllers;

public class PagesController : Controller
{
    private readonly ContentDataService _data;

    public PagesController(ContentDataService data)
    {
        _data = data;
    }

    [HttpGet("/")]
    public IActionResult Sftp()
    {
        ViewData["ActivePage"] = "sftp";
        ViewData["FormAnchor"] = "#sftp-enquiry";
        ViewBag.Plans = _data.GetPlans();
        ViewBag.Faqs = _data.GetFaqs("faq-sftp.json");
        return View();
    }

    [HttpGet("/server-management")]
    public IActionResult ServerManagement()
    {
        ViewData["ActivePage"] = "management";
        ViewData["FormAnchor"] = "#management-enquiry";
        ViewBag.Faqs = _data.GetFaqs("faq-management.json");
        return View();
    }

    [HttpGet("/server-migration")]
    public IActionResult ServerMigration()
    {
        ViewData["ActivePage"] = "migration";
        ViewData["FormAnchor"] = "#migration-enquiry";
        ViewBag.Faqs = _data.GetFaqs("faq-migration.json");
        return View();
    }

    [HttpGet("/contact")]
    public IActionResult Contact()
    {
        ViewData["ActivePage"] = "contact";
        ViewData["FormAnchor"] = "#contact-enquiry";
        ViewBag.Plans = _data.GetPlans();
        return View();
    }

    [HttpGet("/privacy-policy")]
    public IActionResult PrivacyPolicy()
    {
        ViewData["ActivePage"] = "privacy";
        ViewData["FormAnchor"] = "/contact#contact-enquiry";
        return View();
    }

    [HttpGet("/terms-and-conditions")]
    public IActionResult TermsAndConditions()
    {
        ViewData["ActivePage"] = "terms";
        ViewData["FormAnchor"] = "/contact#contact-enquiry";
        return View();
    }
}
