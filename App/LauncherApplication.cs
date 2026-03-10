using Photino.NET;

namespace MinecraftLauncherWebUI.App;

public sealed class LauncherApplication
{
    private readonly WindowFactory WindowFactory;

    public LauncherApplication()
    {
        WindowFactory = new WindowFactory(AppContext.BaseDirectory);
    }

    public void Run()
    {
        var MainWindow = WindowFactory.CreateMainWindow();
        MainWindow.WaitForClose();
    }
}
