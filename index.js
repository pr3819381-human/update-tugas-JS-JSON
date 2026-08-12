```javascript
document.addEventListener("DOMContentLoaded", function () {

    const transactionTable = document.getElementById("transactionTable");
    const totalInvoice = document.getElementById("totalInvoice");
    const totalPendapatan = document.getElementById("totalPendapatan");
    const invoicePaid = document.getElementById("invoicePaid");
    const searchInvoice = document.getElementById("searchInvoice");
    const btnTambah = document.getElementById("btnTambah");
    const btnRefresh = document.getElementById("btnRefresh");
    const invoiceDetail = document.getElementById("invoiceDetail");

    let transactions = [];
    let dataAwal = [];


    function formatRupiah(angka) {
        return "Rp " + Number(angka || 0).toLocaleString("id-ID");
    }


    function updateDashboard(data) {

        totalInvoice.textContent = data.length;

        let total = 0;
        let paid = 0;

        data.forEach(function (item) {

            total += Number(item.total || 0);

            if (
                String(item.payment_status || "").toLowerCase() === "paid"
            ) {
                paid++;
            }

        });

        totalPendapatan.textContent = formatRupiah(total);
        invoicePaid.textContent = paid;
    }


    function tampilkanData(data) {

        transactionTable.innerHTML = "";

        if (data.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 8;
            cell.textContent = "Data transaksi tidak ditemukan.";

            row.appendChild(cell);
            transactionTable.appendChild(row);

            updateDashboard(data);

            return;
        }


        data.forEach(function (item, index) {

            const row = document.createElement("tr");


            const no = document.createElement("td");
            no.textContent = index + 1;


            const invoice = document.createElement("td");
            invoice.textContent = item.invoice_number || "-";


            const tanggal = document.createElement("td");
            tanggal.textContent = item.invoice_date || "-";


            const customer = document.createElement("td");
            customer.textContent =
                item.customer && item.customer.name
                    ? item.customer.name
                    : "-";


            const kasir = document.createElement("td");
            kasir.textContent =
                item.cashier && item.cashier.full_name
                    ? item.cashier.full_name
                    : "-";


            const total = document.createElement("td");
            total.textContent = formatRupiah(item.total);


            const status = document.createElement("td");
            status.textContent = item.payment_status || "-";


            const aksi = document.createElement("td");


            const detailButton = document.createElement("button");

            detailButton.textContent = "Detail";
            detailButton.className = "btn-detail";
            detailButton.dataset.id = item.id;


            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Hapus";
            deleteButton.className = "btn-delete";
            deleteButton.dataset.id = item.id;


            aksi.appendChild(detailButton);
            aksi.appendChild(deleteButton);


            row.appendChild(no);
            row.appendChild(invoice);
            row.appendChild(tanggal);
            row.appendChild(customer);
            row.appendChild(kasir);
            row.appendChild(total);
            row.appendChild(status);
            row.appendChild(aksi);


            transactionTable.appendChild(row);

        });


        updateDashboard(data);
    }


    function tampilkanDetail(id) {

        const item = transactions.find(function (data) {

            return String(data.id) === String(id);

        });


        if (!item) {
            return;
        }


        invoiceDetail.innerHTML = "";


        const judul = document.createElement("h3");
        judul.textContent =
            item.invoice_number || "Invoice";


        const tanggal = document.createElement("p");
        tanggal.textContent =
            "Tanggal: " + (item.invoice_date || "-");


        const customer = document.createElement("p");
        customer.textContent =
            "Customer: " +
            (
                item.customer && item.customer.name
                    ? item.customer.name
                    : "-"
            );


        const kasir = document.createElement("p");
        kasir.textContent =
            "Kasir: " +
            (
                item.cashier && item.cashier.full_name
                    ? item.cashier.full_name
                    : "-"
            );


        const status = document.createElement("p");
        status.textContent =
            "Status: " +
            (item.payment_status || "-");


        const subtotal = document.createElement("p");
        subtotal.textContent =
            "Subtotal: " +
            formatRupiah(item.subtotal);


        const pajak = document.createElement("p");
        pajak.textContent =
            "Pajak: " +
            formatRupiah(item.tax_total);


        const total = document.createElement("p");
        total.textContent =
            "Total: " +
            formatRupiah(item.total);


        invoiceDetail.appendChild(judul);
        invoiceDetail.appendChild(tanggal);
        invoiceDetail.appendChild(customer);
        invoiceDetail.appendChild(kasir);
        invoiceDetail.appendChild(status);
        invoiceDetail.appendChild(subtotal);
        invoiceDetail.appendChild(pajak);
        invoiceDetail.appendChild(total);
    }


    transactionTable.addEventListener("click", function (event) {

        if (event.target.classList.contains("btn-detail")) {

            const id = event.target.dataset.id;

            tampilkanDetail(id);
        }


        if (event.target.classList.contains("btn-delete")) {

            const id = event.target.dataset.id;

            const yakin = confirm(
                "Yakin ingin menghapus transaksi ini?"
            );


            if (!yakin) {
                return;
            }


            transactions = transactions.filter(function (item) {

                return String(item.id) !== String(id);

            });


            tampilkanData(transactions);

            invoiceDetail.textContent =
                "Transaksi berhasil dihapus dari tampilan.";
        }

    });


    searchInvoice.addEventListener("input", function () {

        const keyword =
            searchInvoice.value.toLowerCase().trim();


        if (keyword === "") {

            tampilkanData(transactions);

            return;
        }


        const hasil = transactions.filter(function (item) {

            const invoice =
                String(item.invoice_number || "").toLowerCase();


            const customer =
                item.customer && item.customer.name
                    ? String(item.customer.name).toLowerCase()
                    : "";


            const cashier =
                item.cashier && item.cashier.full_name
                    ? String(item.cashier.full_name).toLowerCase()
                    : "";


            return (
                invoice.includes(keyword) ||
                customer.includes(keyword) ||
                cashier.includes(keyword)
            );

        });


        tampilkanData(hasil);
    });


    btnTambah.addEventListener("click", function () {

        const invoice = prompt(
            "Masukkan nomor invoice:",
            "SI/00080"
        );


        if (!invoice) {
            return;
        }


        const customer = prompt(
            "Masukkan nama customer:",
            "Customer Baru"
        );


        if (!customer) {
            return;
        }


        const totalInput = prompt(
            "Masukkan total transaksi:",
            "100000"
        );


        if (!totalInput) {
            return;
        }


        const total = Number(totalInput);


        if (Number.isNaN(total)) {

            alert("Total harus berupa angka.");

            return;
        }


        const dataBaru = {

            id: Date.now(),

            invoice_number: invoice,

            invoice_date: new Date().toISOString(),

            customer: {
                name: customer
            },

            cashier: {
                full_name: "Admin"
            },

            subtotal: total,

            tax_total: 0,

            total: total,

            payment_status: "paid"

        };


        transactions.push(dataBaru);

        tampilkanData(transactions);

        tampilkanDetail(dataBaru.id);
    });


    btnRefresh.addEventListener("click", function () {

        transactions =
            JSON.parse(JSON.stringify(dataAwal));

        searchInvoice.value = "";

        tampilkanData(transactions);

        invoiceDetail.textContent =
            "Klik tombol Detail untuk melihat invoice.";
    });


    fetch("transactions.json")

        .then(function (response) {

            if (!response.ok) {

                throw new Error(
                    "File transactions.json tidak ditemukan."
                );
            }

            return response.json();
        })


        .then(function (data) {

            transactions = data.transactions;

            dataAwal =
                JSON.parse(
                    JSON.stringify(data.transactions)
                );

            tampilkanData(transactions);
        })


        .catch(function (error) {

            console.error(error);

            transactionTable.innerHTML = "";

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 8;
            cell.textContent =
                "Gagal memuat transactions.json";

            row.appendChild(cell);
            transactionTable.appendChild(row);
        });

});
```;
