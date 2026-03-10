const PageName = document.body.dataset.page || "";

const PlaceholderInstances = [
    { Id: "template-1", Name: "TEMPLATE Instance", Version: "TEMPLATE Version" }
];

const PlaceholderVersions = [
    { Name: "TEMPLATE Release", Type: "TEMPLATE" }
];

function SendMessage(Action, Value = "") {
    const Message = JSON.stringify({ Action, Value });

    if (window.external && typeof window.external.sendMessage === "function") {
        window.external.sendMessage(Message);
        return;
    }

    console.log("[Missing Photino Bridge]", Message);
}

function BindClick(Id, Handler) {
    const Element = document.getElementById(Id);
    if (!Element) {
        return;
    }

    Element.addEventListener("click", Event => {
        Event.preventDefault();
        Handler(Event);
    });
}

function InitTabs() {
    const Containers = document.querySelectorAll(".tabs-container");

    Containers.forEach(Container => {
        const Buttons = Container.querySelectorAll(".tab-btn");

        Buttons.forEach(Button => {
            Button.addEventListener("click", () => {
                Container.querySelectorAll(".tab-btn").forEach(Item => Item.classList.remove("active"));
                Container.querySelectorAll(".tab-pane").forEach(Item => Item.classList.remove("active"));

                Button.classList.add("active");

                const TargetId = Button.dataset.target;
                const TargetPane = Container.querySelector(`#${TargetId}`);
                if (TargetPane) {
                    TargetPane.classList.add("active");
                }
            });
        });
    });
}

function RenderEmptyState(ContainerId, Text) {
    const Container = document.getElementById(ContainerId);
    if (!Container) {
        return;
    }

    Container.innerHTML = `<div class="empty-state">${Text}</div>`;
}

function RenderMainPlaceholders() {
    const SidebarList = document.getElementById("SidebarInstanceList");
    const InstanceGrid = document.getElementById("InstanceGrid");

    if (SidebarList) {
        SidebarList.innerHTML = PlaceholderInstances.map(Instance => `
            <div class="list-item" data-instance-id="${Instance.Id}">
                <div>
                    <div class="list-item-title">${Instance.Name}</div>
                    <div class="list-item-subtitle">${Instance.Version}</div>
                </div>
            </div>
        `).join("");
    }

    if (InstanceGrid) {
        InstanceGrid.innerHTML = PlaceholderInstances.map(Instance => `
            <div class="instance-card" data-instance-id="${Instance.Id}">
                <div class="instance-icon"></div>
                <div class="instance-name">${Instance.Name}</div>
            </div>
        `).join("");

        InstanceGrid.querySelectorAll(".instance-card").forEach(Card => {
            Card.addEventListener("click", () => SendMessage("openInstance", Card.dataset.instanceId || ""));
        });
    }
}

function RenderAddInstancePlaceholders() {
    const VersionList = document.getElementById("VersionList");
    const VersionDropdown = document.getElementById("SelectedVersionDropdown");

    if (VersionList) {
        VersionList.innerHTML = PlaceholderVersions.map(Version => `
            <div class="list-item" data-version-name="${Version.Name}">
                <div>
                    <div class="list-item-title">${Version.Name}</div>
                    <div class="list-item-subtitle">${Version.Type}</div>
                </div>
            </div>
        `).join("");
    }

    if (VersionDropdown) {
        VersionDropdown.innerHTML = PlaceholderVersions.map(Version => `<option>${Version.Name}</option>`).join("");
    }
}

function RenderInstancePlaceholders() {
    RenderEmptyState("ModsTableBody", "");

    const ModsTableBody = document.getElementById("ModsTableBody");
    if (ModsTableBody) {
        ModsTableBody.innerHTML = `
            <tr>
                <td class="column-center"><input type="checkbox"></td>
                <td>TEMPLATE Mod</td>
                <td>TEMPLATE Version</td>
                <td>TEMPLATE Author</td>
            </tr>
        `;
    }

    RenderEmptyState("ScreenshotsGrid", "No screenshots yet.");

    const InstanceConsoleLog = document.getElementById("InstanceConsoleLog");
    if (InstanceConsoleLog) {
        InstanceConsoleLog.textContent = "[TEMPLATE] Instance console output will appear here.";
    }
}

function RenderConsolePlaceholders() {
    const StandaloneConsoleLog = document.getElementById("StandaloneConsoleLog");
    if (StandaloneConsoleLog) {
        StandaloneConsoleLog.textContent = "[TEMPLATE] Standalone console output will appear here.";
    }
}

function BindMessages() {
    BindClick("AddInstanceButton", () => SendMessage("openAddInstance"));
    BindClick("OpenSettingsButton", () => SendMessage("openSettings"));
    BindClick("EditInstanceButton", () => SendMessage("openInstance"));
    BindClick("OpenConsoleButton", () => SendMessage("openConsole"));
    BindClick("CancelInstanceButton", () => SendMessage("closeWindow"));
    BindClick("CloseWindowButton", () => SendMessage("closeWindow"));
    BindClick("CreateInstanceButton", () => SendMessage("placeholder", "createInstance"));
    BindClick("LaunchButton", () => SendMessage("placeholder", "launch"));
    BindClick("DeleteInstanceButton", () => SendMessage("placeholder", "deleteInstance"));
    BindClick("ClearConsoleButton", () => SendMessage("placeholder", "clearConsole"));
    BindClick("CopyConsoleButton", () => SendMessage("placeholder", "copyConsole"));
    BindClick("SelectIconButton", () => SendMessage("placeholder", "selectIcon"));
    BindClick("BrowseJavaPathButton", () => SendMessage("placeholder", "browseJavaPath"));
    BindClick("AddMicrosoftAccountButton", () => SendMessage("placeholder", "addMicrosoftAccount"));
    BindClick("AddOfflineAccountButton", () => SendMessage("placeholder", "addOfflineAccount"));
    BindClick("AddModButton", () => SendMessage("placeholder", "addMod"));
    BindClick("RemoveModButton", () => SendMessage("placeholder", "removeMod"));
    BindClick("ViewScreenshotsFolderButton", () => SendMessage("placeholder", "viewScreenshotsFolder"));
}

function InitPage() {
    switch (PageName) {
        case "index":
            RenderMainPlaceholders();
            break;
        case "add-instance":
            RenderAddInstancePlaceholders();
            break;
        case "instance":
            RenderInstancePlaceholders();
            break;
        case "console":
            RenderConsolePlaceholders();
            break;
    }
}

function InitReceiveMessage() {
    if (!window.external || typeof window.external.receiveMessage !== "function") {
        return;
    }

    window.external.receiveMessage(Message => {
        console.log("[Photino]", Message);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    InitTabs();
    BindMessages();
    InitPage();
    InitReceiveMessage();
});
