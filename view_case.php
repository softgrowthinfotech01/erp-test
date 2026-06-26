
<!DOCTYPE html>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
 

    <title>Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>
<style>
    .sortable::after {
    content: " ⬍";
    font-size: 12px;
    color: #888;
}

.sortable.asc::after {
    content: " ↑";
    color: #000;
}

.sortable.desc::after {
    content: " ↓";
    color: #000;
}
</style>
</head>

<body class="bg-gray-100">

    <div class="min-h-screen flex flex-col">

        <?php include "header.php"; ?>

        <div class="flex flex-col md:flex-row">

            <?php include "sidebar.php"; ?>


            <!-- Main Content -->
            <div class="flex-1 p-4 md:p-6">

                <div class="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-5">

                    <!-- Controls -->
                    <div class="flex flex-col md:flex-row justify-between items-center gap-3 mb-4">

                        <input type="text" id="searchInput" placeholder="Search by Name..."
                            class="w-full md:w-1/3 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none">

                        <div class="flex items-center gap-2 text-sm text-gray-600">

                            <label>Show</label>

                            <select id="perPageSelect" class="border border-gray-300 rounded px-2 py-1">

                                <option value="5">5</option>
                                <option value="10" selected>10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>

                            </select>

                            <span>entries</span>
                            <div class="flex items-center gap-2">

                                <select id="exportSelect" class="border border-gray-300 rounded px-3 py-2 text-sm">
                                    <option value="">Export</option>
                                    <option value="pdf">Export PDF</option>
                                    <option value="excel">Export Excel</option>
                                    <option value="word">Export Word</option>
                                </select>

                            </div>

                        </div>



                    </div>


                    <!-- Loader -->
                    <div id="tableLoader" class="hidden text-center py-6">
                        <div
                            class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent">
                        </div>
                        <p class="mt-2 text-gray-600">Loading...</p>
                    </div>


                    <!-- Table -->
                    <div class="overflow-x-auto">

                        <table class="w-full text-sm text-left border border-gray-200">

                            <thead class="bg-gray-100 text-gray-700 text-xs uppercase">
                                <tr class="text-center">
                                    <th class="px-4 py-3 cursor-pointer sortable" onclick="sortTable(0)"># </th>
                                    <th class="px-4 py-3 cursor-pointer sortable" onclick="sortTable(1)">Name </th>
                                    <th class="px-4 py-3 cursor-pointer sortable" onclick="sortTable(2)">Phone Number </th>
                                    <th class="px-4 py-3 cursor-pointer sortable" onclick="sortTable(3)">Address </th>
                                    <th class="px-4 py-3 cursor-pointer sortable" onclick="sortTable(4)">Date </th>
                                    <th class="px-4 py-3 cursor-pointer sortable" onclick="sortTable(5)">Status </th>
                                    <th class="px-4 py-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody id="locationTableBody">


                                        <tr class="border-b hover:bg-gray-50 text-center">
                                            <td class="px-4 py-3"></td>
                                            <td class="px-4 py-3"></td>
                                            <td class="px-4 py-3"></td>
                                            <td class="px-4 py-3"></td>
                                            <td class="px-4 py-3"></td>

                                            <td class="px-4 py-3">

                                               

                                            </td>

                                            <td class="px-4 py-3 ">

                                                <div class="flex flex-col sm:flex-row gap-2">

                                                    <a href=""
                                                        class="inline-block text-center px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500 transition">
                                                        Update
                                                    </a>

                                                    <a href=""
                                                        class="inline-block text-center px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-500 transition"
                                                        onclick="return confirm('Are you sure you want to delete this case?')">
                                                        Delete
                                                    </a>

                                                </div>

                                            </td>

                                        </tr>

                                      

                                    <tr>
                                        <td colspan="7" class="text-center py-4 text-gray-500">
                                            No cases found
                                        </td>
                                    </tr>

                                    
                            </tbody>

                        </table>

                    </div>


                    <!-- Pagination -->
                    <div id="paginationControls" class="flex justify-center gap-2 mt-4"></div>

                    <div id="resultInfo" class="text-sm text-gray-600 text-center mt-2"></div>

                </div>

            </div>

        </div>

        <?php include "footer.php"; ?>

    </div>

<script id="z7x9kp">


document.getElementById("searchInput").addEventListener("keyup", function () {

    let filter = this.value.toLowerCase();
    let rows = document.querySelectorAll("#locationTableBody tr");

    rows.forEach(function (row) {

        let name = row.cells[1]?.innerText.toLowerCase() || "";
        let phone = row.cells[2]?.innerText.toLowerCase() || "";
        let status = row.cells[5]?.innerText.toLowerCase() || "";

        if (
            name.includes(filter) ||
            phone.includes(filter) ||
            status.includes(filter)
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});



        // pagination 

        let rowsPerPage = 10;
        let currentPage = 1;

        const table = document.getElementById("locationTableBody");
        const rows = table.querySelectorAll("tr");

        const pagination = document.getElementById("paginationControls");
        const perPageSelect = document.getElementById("perPageSelect");

        function showPage(page) {

            currentPage = page;

            let start = (page - 1) * rowsPerPage;
            let end = start + rowsPerPage;

            rows.forEach((row, i) => {
                row.style.display = (i >= start && i < end) ? "" : "none";
            });

            updatePagination();

        }

        function updatePagination() {

            pagination.innerHTML = "";

            let pageCount = Math.ceil(rows.length / rowsPerPage);

            for (let i = 1; i <= pageCount; i++) {

                let btn = document.createElement("button");

                btn.textContent = i;

                btn.className =
                    "px-3 py-1 border rounded hover:bg-blue-500 hover:text-white";

                if (i === currentPage)
                    btn.classList.add("bg-blue-500", "text-white");

                btn.onclick = () => showPage(i);

                pagination.appendChild(btn);

            }

        }

        perPageSelect.addEventListener("change", function () {

            rowsPerPage = parseInt(this.value);
            showPage(1);

        });

        showPage(1);

    </script>

    <!-- Export code -->
<script>

document.getElementById("exportSelect").addEventListener("change", function () {

    let type = this.value;
    if (!type) return;

    let table = document.querySelector("table");

    // 🔥 get cleaned table (without Actions column)
    let cleanTable = getTableWithoutLastColumn(table);

    if (type === "excel") {
        exportToExcel(cleanTable);
    }
    else if (type === "pdf") {
        exportToPDF(cleanTable);
    }
    else if (type === "word") {
        exportToWord(cleanTable);
    }

    this.value = "";

});


// ✅ Remove last column (Actions)
function getTableWithoutLastColumn(table) {

    let clone = table.cloneNode(true);

    // remove last column from header
    let headerRows = clone.querySelectorAll("thead tr");
    headerRows.forEach(row => row.deleteCell(-1));

    // remove last column from body
    let bodyRows = clone.querySelectorAll("tbody tr");
    bodyRows.forEach(row => {
        if (row.cells.length > 0) {
            row.deleteCell(-1);
        }
    });

    return clone;
}


// ✅ Excel Export
function exportToExcel(table) {

    let wb = XLSX.utils.table_to_book(table, { sheet: "Cases" });
    XLSX.writeFile(wb, "cases.xlsx");

}


// ✅ PDF Export
function exportToPDF(table) {

    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    doc.autoTable({
        html: table,
        startY: 10,
        theme: 'grid'
    });

    doc.save("cases.pdf");

}


// ✅ Word Export
function exportToWord(table) {

    let html = `
        <html>
        <head><meta charset="utf-8"></head>
        <body>${table.outerHTML}</body>
        </html>
    `;

    let blob = new Blob(['\ufeff', html], {
        type: 'application/msword'
    });

    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "cases.doc";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

}

</script>


    <!-- for sort -->

    <script>

        let sortDirection = {};
        function sortTable(colIndex) {

    const table = document.getElementById("locationTableBody");
    let rows = Array.from(table.querySelectorAll("tr"));

    let isAsc = !sortDirection[colIndex];
    sortDirection[colIndex] = isAsc;

    // 🔥 remove old classes
    document.querySelectorAll("th.sortable").forEach(th => {
        th.classList.remove("asc", "desc");
    });

    // 🔥 add class to current column
    let th = document.querySelectorAll("th.sortable")[colIndex];
    if (th) th.classList.add(isAsc ? "asc" : "desc");

    rows.sort((a, b) => {

        let A = a.cells[colIndex].innerText.trim().toLowerCase();
        let B = b.cells[colIndex].innerText.trim().toLowerCase();

        if (colIndex === 4) {
            A = parseDate(A);
            B = parseDate(B);
        }

        if (!isNaN(A) && !isNaN(B)) {
            return isAsc ? A - B : B - A;
        }

        if (A < B) return isAsc ? -1 : 1;
        if (A > B) return isAsc ? 1 : -1;
        return 0;

    });

    rows.forEach(row => table.appendChild(row));

    showPage(1);
}

        function parseDate(dateStr) {

            let parts = dateStr.split("-");
            return new Date(parts[2], parts[1] - 1, parts[0]);

        }

    </script>
    <!-- SheetJS (Excel) -->
    <script src="https://cdn.jsdelivr.net/npm/xlsx/dist/xlsx.full.min.js"></script>

    <!-- jsPDF -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>

    <!-- jsPDF AutoTable -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.31/jspdf.plugin.autotable.min.js"></script>

</body>

</html>