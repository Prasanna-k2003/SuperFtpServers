using System.Text.Json.Serialization;

namespace SuperFTPServers.Models;

public class SuperSuiteLinkModel
{
    [JsonPropertyName("label")]
    public string Label { get; set; } = string.Empty;

    [JsonPropertyName("url")]
    public string? Url { get; set; }
}
