using System.Globalization;
using System.Text.Json.Serialization;

namespace SuperFTPServers.Models;

public class PlanModel
{
    [JsonPropertyName("id")]
    public string Id { get; set; } = string.Empty;

    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;

    [JsonPropertyName("monthly")]
    public int Monthly { get; set; }

    [JsonPropertyName("yearlyBilled")]
    public int YearlyBilled { get; set; }

    [JsonPropertyName("yearlyList")]
    public int YearlyList { get; set; }

    [JsonPropertyName("yearlyPerMonth")]
    public int YearlyPerMonth { get; set; }

    [JsonPropertyName("save")]
    public int Save { get; set; }

    [JsonPropertyName("pricePerYear")]
    public int PricePerYear { get; set; }

    [JsonPropertyName("currency")]
    public string Currency { get; set; } = "INR";

    [JsonPropertyName("storageGB")]
    public int StorageGB { get; set; }

    [JsonPropertyName("bandwidthTB")]
    public int BandwidthTB { get; set; }

    [JsonPropertyName("maxFileGB")]
    public int MaxFileGB { get; set; }

    [JsonPropertyName("users")]
    public int? Users { get; set; }

    [JsonPropertyName("usersLabel")]
    public string UsersLabel { get; set; } = string.Empty;

    [JsonPropertyName("button")]
    public string Button { get; set; } = string.Empty;

    [JsonPropertyName("formLabel")]
    public string FormLabel { get; set; } = string.Empty;

    [JsonIgnore]
    public string FormattedPrice => $"₹{YearlyBilled.ToString("N0", CultureInfo.GetCultureInfo("en-IN"))} / Year";
}
