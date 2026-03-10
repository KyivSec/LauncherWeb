namespace MinecraftLauncherWebUI.Models;

public sealed class LauncherSettings
{
    public int WindowWidth { get; set; }
    public int WindowHeight { get; set; }
    public string JavaPath { get; set; } = string.Empty;
    public int MinimumMemoryMb { get; set; }
    public int MaximumMemoryMb { get; set; }
}
