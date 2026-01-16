$(function () {

    const STORAGE_KEY = "customer_data";

    // 1️⃣ LOAD DATA FROM LOCAL STORAGE
    let customers = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
        { id: 1, name: "Thomas Hardy", address: "89 Chiaroscuro Rd.", city: "Portland", pin: "97219", country: "USA" },
        { id: 2, name: "Maria Anders", address: "Obere Str. 57", city: "Berlin", pin: "12209", country: "Germany" },
        { id: 3, name: "Fran Wilson", address: "C/ Araquil, 67", city: "Madrid", pin: "28023", country: "Spain" }
    ];

    renderTable(customers);

    // 2️⃣ SAVE TO LOCAL STORAGE
    function saveToStorage() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    }

    // SEARCH
    $("#searchBox").on("keyup", function () {
        let value = $(this).val().toLowerCase();
        let filtered = customers.filter(c =>
            Object.values(c).some(v => String(v).toLowerCase().includes(value))
        );
        renderTable(filtered);
    });

    // RENDER TABLE
    function renderTable(data) {
        let rows = "";
        data.forEach((c, i) => {
            rows += `
            <tr data-id="${c.id}">
                <td>${i + 1}</td>
                <td>${c.name}</td>
                <td>${c.address}</td>
                <td>${c.city}</td>
                <td>${c.pin}</td>
                <td>${c.country}</td>
                <td>
                    <span class="action-btn edit" onclick="editRow(${c.id})">✏️</span>
                    <span class="action-btn delete" onclick="deleteRow(${c.id})">🗑️</span>
                </td>
            </tr>`;
        });
        $("#customerTable tbody").html(rows);
    }

    // ADD NEW ROW
    window.addNewRow = function () {

        if ($("#customerTable input").length > 0) {
            alert("Please save the current row first");
            return;
        }

        let id = Date.now();

        customers.unshift({
            id: id,
            name: "",
            address: "",
            city: "",
            pin: "",
            country: ""
        });

        saveToStorage();
        renderTable(customers);
        editRow(id);
    };

    // EDIT
    window.editRow = function (id) {
        let row = customers.find(c => c.id === id);
        let tr = $(`tr[data-id='${id}']`);

        tr.html(`
            <td>#</td>
            <td><input value="${row.name}"></td>
            <td><input value="${row.address}"></td>
            <td><input value="${row.city}"></td>
            <td><input value="${row.pin}"></td>
            <td><input value="${row.country}"></td>
            <td>
                <span class="action-btn save" onclick="saveRow(${id})">💾</span>
                <span class="action-btn delete" onclick="deleteRow(${id})">🗑️</span>
            </td>
        `);

        tr.find("input").first().focus();
    };

    // SAVE
    window.saveRow = function (id) {
        let tr = $(`tr[data-id='${id}']`);
        let inputs = tr.find("input");

        let obj = customers.find(c => c.id === id);
        obj.name = inputs.eq(0).val();
        obj.address = inputs.eq(1).val();
        obj.city = inputs.eq(2).val();
        obj.pin = inputs.eq(3).val();
        obj.country = inputs.eq(4).val();

        saveToStorage();
        renderTable(customers);
    };

    // DELETE
    window.deleteRow = function (id) {
        customers = customers.filter(c => c.id !== id);
        saveToStorage();
        renderTable(customers);
    };

});
