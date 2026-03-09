/* admin.js - Admin Panel Functionality */

// Save new tool to LocalStorage
function saveTool(name, category, url, desc) {
    let tools = JSON.parse(localStorage.getItem("tools")) || [];
    tools.push({ name, cat: category, url, desc });
    localStorage.setItem("tools", JSON.stringify(tools));
    alert("Tool saved successfully!");
}

// Load tools from LocalStorage on page load
function loadTools() {
    let tools = JSON.parse(localStorage.getItem("tools")) || [];
    const tableBody = document.querySelector("#toolsTable tbody");
    if (!tableBody) return;
    tableBody.innerHTML = "";
    tools.forEach((tool, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${tool.name}</td>
            <td>${tool.cat}</td>
            <td>${tool.url}</td>
            <td>
                <button onclick="editTool(${index})">Edit</button>
                <button onclick="deleteTool(${index})">Delete</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// Edit a tool
function editTool(index) {
    let tools = JSON.parse(localStorage.getItem("tools")) || [];
    let tool = tools[index];
    const name = prompt("Edit tool name:", tool.name);
    const url = prompt("Edit URL:", tool.url);
    const desc = prompt("Edit description:", tool.desc);
    if (name && url && desc) {
        tools[index] = { ...tool, name, url, desc };
        localStorage.setItem("tools", JSON.stringify(tools));
        loadTools();
    }
}

// Delete a tool
function deleteTool(index) {
    if (!confirm("Are you sure you want to delete this tool?")) return;
    let tools = JSON.parse(localStorage.getItem("tools")) || [];
    tools.splice(index, 1);
    localStorage.setItem("tools", JSON.stringify(tools));
    loadTools();
}

// Initialize tools table when page loads
window.onload = loadTools;
