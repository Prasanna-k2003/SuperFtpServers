using System.Text.Json.Serialization;

namespace SuperFTPServers.Models;

public class FaqItemModel
{
    [JsonPropertyName("question")]
    public string Question { get; set; } = string.Empty;

    [JsonPropertyName("answer")]
    public string Answer { get; set; } = string.Empty;
}

public class FaqCategoryModel
{
    [JsonPropertyName("category")]
    public string Category { get; set; } = string.Empty;

    [JsonPropertyName("items")]
    public List<FaqItemModel> Items { get; set; } = new();
}
