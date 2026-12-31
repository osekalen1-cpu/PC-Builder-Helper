
const saveButton = document.getElementById("saveBuild");
const clearButton = document.getElementById("clearBuild");
const buildList = document.getElementById("buildList");

saveButton.addEventListener("click", function () {
    const cpu = document.getElementById("cpu").value;
    const gpu = document.getElementById("gpu").value;
    const ram = document.getElementById("ram").value;
    const storage = document.getElementById("storage").value;
    const price = document.getElementById("price").value;

    if (!cpu && !gpu && !ram && !storage && !price) {
        alert("Please enter at least one component!");
        return;
    }

    const build = {
        CPU: cpu || "Not selected",
        GPU: gpu || "Not selected",
        RAM: ram || "Not selected",
        Storage: storage || "Not selected",
        Price: price ? "€" + price : "Not specified"
    };

    buildList.replaceChildren();

    for (const [name, value] of Object.entries(build)) {
        const paragraph = document.createElement("p");
        paragraph.textContent = name + ": " + value;
        buildList.appendChild(paragraph);
    }

    alert("Your PC build has been saved!");
});

clearButton.addEventListener("click", function () {
    ["cpu", "gpu", "ram", "storage", "price"].forEach(id => {
        document.getElementById(id).value = "";
    });

    buildList.textContent = "Your components will appear here.";
});

