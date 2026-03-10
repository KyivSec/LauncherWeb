using System.Text.Json;
using Photino.NET;
using System.Drawing;

namespace MinecraftLauncherWebUI.App;

public sealed class WindowFactory
{
    private readonly string RootPath;
    private readonly List<PhotinoWindow> ChildWindows = new();

    public WindowFactory(string rootPath)
    {
        RootPath = rootPath;
    }

    public PhotinoWindow CreateMainWindow()
    {
        var MainWindow = CreateWindow(
            parentWindow: null,
            title: "Minecraft Launcher",
            relativePagePath: "wwwroot/index.html",
            width: 1240,
            height: 860,
            isResizable: true);

        return MainWindow;
    }

    private PhotinoWindow CreateWindow(
        PhotinoWindow? parentWindow,
        string title,
        string relativePagePath,
        int width,
        int height,
        bool isResizable)
    {
        var Window = parentWindow is null ? new PhotinoWindow() : new PhotinoWindow(parentWindow);

        Window
            .SetTitle(title)
            .SetUseOsDefaultSize(false)
            .SetSize(new Size(width, height))
            .Center()
            .SetResizable(isResizable)
            .RegisterWebMessageReceivedHandler((object? sender, string message) => HandleWebMessage(sender, message))
            .RegisterWindowClosingHandler(HandleWindowClosing)
            .Load(GetPagePath(relativePagePath));

        if (parentWindow is not null)
        {
            ChildWindows.Add(Window);
        }

        return Window;
    }

    private string GetPagePath(string relativePagePath)
    {
        return Path.Combine(RootPath, relativePagePath);
    }

    private void HandleWebMessage(object? sender, string message)
    {
        if (sender is not PhotinoWindow SenderWindow)
        {
            return;
        }

        WebMessage? WebMessage;

        try
        {
            WebMessage = JsonSerializer.Deserialize<WebMessage>(message);
        }
        catch
        {
            return;
        }

        if (WebMessage is null || string.IsNullOrWhiteSpace(WebMessage.Action))
        {
            return;
        }

        switch (WebMessage.Action)
        {
            case WebAction.OpenSettings:
                CreateWindow(SenderWindow, "Settings", "wwwroot/settings.html", 980, 760, true);
                break;

            case WebAction.OpenAddInstance:
                CreateWindow(SenderWindow, "Add Instance", "wwwroot/add-instance.html", 1120, 760, true);
                break;

            case WebAction.OpenInstance:
                CreateWindow(SenderWindow, "Instance", "wwwroot/instance.html", 1160, 820, true);
                break;

            case WebAction.OpenConsole:
                CreateWindow(SenderWindow, "Console", "wwwroot/console.html", 1000, 700, true);
                break;

            case WebAction.CloseWindow:
                SenderWindow.Close();
                break;

            case WebAction.Placeholder:
                SenderWindow.SendWebMessage($"Placeholder action received: {WebMessage.Value}");
                break;
        }
    }

    private bool HandleWindowClosing(object? sender, EventArgs args)
    {
        if (sender is PhotinoWindow ClosedWindow)
        {
            ChildWindows.Remove(ClosedWindow);
        }

        return false;
    }
}
