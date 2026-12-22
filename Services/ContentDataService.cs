using System.Text.Json;
using SuperFTPServers.Models;

namespace SuperFTPServers.Services;

public class ContentDataService
{
    private readonly IWebHostEnvironment _env;
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    public ContentDataService(IWebHostEnvironment env)
    {
        _env = env;
    }

    public List<PlanModel> GetPlans()
    {
        var path = Path.Combine(_env.ContentRootPath, "Data", "plans.json");
        var json = File.ReadAllText(path);
        return JsonSerializer.Deserialize<List<PlanModel>>(json, JsonOptions) ?? new List<PlanModel>();
    }

    public List<FaqCategoryModel> GetFaqs(string fileName)
    {
        var path = Path.Combine(_env.ContentRootPath, "Data", fileName);
        if (!File.Exists(path))
        {
            return new List<FaqCategoryModel>();
        }
        var json = File.ReadAllText(path);
        return JsonSerializer.Deserialize<List<FaqCategoryModel>>(json, JsonOptions) ?? new List<FaqCategoryModel>();
    }

    public List<SuperSuiteLinkModel> GetSuperSuiteLinks()
    {
        var path = Path.Combine(_env.ContentRootPath, "Data", "super-suite.json");
        if (!File.Exists(path))
        {
            return new List<SuperSuiteLinkModel>();
        }
        var json = File.ReadAllText(path);
        return JsonSerializer.Deserialize<List<SuperSuiteLinkModel>>(json, JsonOptions) ?? new List<SuperSuiteLinkModel>();
    }

    public bool ImageExists(string fileName)
    {
        var path = Path.Combine(_env.WebRootPath, "images", fileName);
        return File.Exists(path);
    }
}
