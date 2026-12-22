namespace SuperFTPServers.Models;

public class HeroViewModel
{
    public string Badge { get; set; } = string.Empty;
    public string Heading { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<string> TrustPoints { get; set; } = new();
    public string PrimaryButtonText { get; set; } = string.Empty;
    public string PrimaryButtonHref { get; set; } = string.Empty;
    public string SecondaryButtonText { get; set; } = string.Empty;
    public string SecondaryButtonHref { get; set; } = string.Empty;
    public string ImageFile { get; set; } = string.Empty;
    public string ImageAlt { get; set; } = string.Empty;
}

public class BenefitItem
{
    public string IconName { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}

public class BenefitsStripViewModel
{
    public string Heading { get; set; } = string.Empty;
    public string StripClass { get; set; } = "strip-white";
    public List<BenefitItem> Items { get; set; } = new();
}

public class CtaStripViewModel
{
    public string Heading { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string FormAnchor { get; set; } = "#sftp-enquiry";
    public string WhatsAppUrl { get; set; } = string.Empty;
    public string StripClass { get; set; } = string.Empty;
}

public class FaqAccordionViewModel
{
    public string Id { get; set; } = "faq";
    public string Heading { get; set; } = "Frequently Asked Questions";
    public string? Description { get; set; }
    public string SearchPlaceholder { get; set; } = "Search FAQs (e.g., SFTP, port, FileZilla, users)...";
    public string StripClass { get; set; } = "strip-light";
    public List<FaqCategoryModel> Categories { get; set; } = new();
    public List<string>? CategoryOrder { get; set; }
}

public class StepItem
{
    public int Number { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}
