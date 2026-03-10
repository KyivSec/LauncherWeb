namespace MinecraftLauncherWebUI.Models;

public sealed class AddInstanceTemplate
{
    public string Name { get; set; } = string.Empty;
    public string MinecraftVersion { get; set; } = string.Empty;
    public string Modloader { get; set; } = string.Empty;
    public string IconPath { get; set; } = string.Empty;
}
