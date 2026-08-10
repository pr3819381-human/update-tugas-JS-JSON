const transactions = [
  {
    id: "ae7cc946-2af5-4298-bdbf-d1d390c9edd8",
    invoice_number: "SI/00079",
    invoice_date: "2026-08-04T00:00:00.000Z",
    company_id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
    company: {
      id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
      name: "Landtick Company",
      address: "Sleman, Yogyakarta",
      logo_url:
        "https://res.cloudinary.com/dwzhb0ozu/image/upload/v1778083818/companies/ao1jxojypeqmfi5rs9un.webp",
      email: "landtick99@gmail.com",
      phone: "0859106962315",
    },
    shift_id: "0bf0bafc-fac6-4cd9-bf52-8d9d70f2429d",
    shift: {
      id: "0bf0bafc-fac6-4cd9-bf52-8d9d70f2429d",
      shift_number: "SH-20260804-0002",
    },
    customer_id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
    customer: {
      id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
      name: "POS Customer",
      company_name: null,
      email: null,
      address: null,
      phone: null,
    },
    cashier_id: "8ad089c4-3e0f-470b-938d-f9f95bc854cb",
    cashier: {
      id: "8ad089c4-3e0f-470b-938d-f9f95bc854cb",
      full_name: "Kia",
    },
    currency: "IDR",
    subtotal: 160000,
    tax_total: 17600,
    total: 97600,
    document_status: "posted",
    payment_status: "paid",
    paid_amount: 97600,
    outstanding: 0,
    note: null,
    created_at: "2026-08-04T07:24:03.287Z",
    updated_at: "2026-08-04T07:24:23.589Z",
    is_pos: true,
    is_compliment: false,
    is_tax_inclusive: false,
    sales_invoice_items: [
      {
        id: "0a7e8830-16c3-4202-afa2-452df7c1ec09",
        product_id: "4de5d5e7-e645-4a0a-936d-5c39bade9b29",
        product: {
          id: "4de5d5e7-e645-4a0a-936d-5c39bade9b29",
          name: "Cleaning Macbook Semua Series ",
          sku: "SKU/00004",
          images: [],
          purchase_price: 100000,
          sale_price: 200000,
          is_stock_tracked: false,
          can_be_purchased: true,
          can_be_sold: true,
          sell_account_id: "2a68e875-3599-456a-b31f-124d1250cd0f",
          purchase_account_id: "6f67fd56-4487-4169-ada7-98c330efac59",
          track_account_id: "b2e18e99-080e-4df7-93ea-bbbdad631d58",
          product_category: {
            id: "0459f2b7-0cc5-4cd3-8c10-134e97a7412b",
            name: "Elektronik",
          },
          unit: {
            id: "5c6cb1f1-1b03-41b6-8c4b-90cb12118317",
            name: "Pcs",
            code: "Pcs",
          },
        },
        description: "Cleaning Macbook Semua Series ",
        quantity: 1,
        unit_price: 200000,
        discount: 20,
        tax_id: "d26a1f01-c24f-4e66-b624-4a2134d5fa23",
        tax: {
          id: "d26a1f01-c24f-4e66-b624-4a2134d5fa23",
          name: "PPN 11%",
          rate: 11,
        },
        line_total: 160000,
        is_compliment: false,
      },
    ],
    transaction_fees: [],
    additional_discounts: [
      {
        id: "274ac5da-2a5d-492e-bc6c-17132be74bff",
        name: "Diskon Owner",
        type: "percent",
        value: 50,
        amount: 80000,
      },
    ],
    payments: [
      {
        id: "ffc62162-56bb-4fc7-8c30-b4aaf83c0003",
        method: "QRIS JAGO",
        amount: 97600,
        account_id: "f62079f4-f6b0-4887-aea1-c30f9e0dcf83",
        account: {
          id: "f62079f4-f6b0-4887-aea1-c30f9e0dcf83",
          name: "Rekening Jago",
        },
        reference_no: "IP/00054",
        note: "Payment for SI/00079",
        payment_date: "2026-08-04T00:00:00.000Z",
      },
    ],
  },
  {
    id: "9e06faf9-f955-4def-b573-cb9f843f0dc4",
    invoice_number: "SI/00078",
    invoice_date: "2026-07-25T00:00:00.000Z",
    company_id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
    company: {
      id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
      name: "Landtick Company",
      address: "Sleman, Yogyakarta",
      logo_url:
        "https://res.cloudinary.com/dwzhb0ozu/image/upload/v1778083818/companies/ao1jxojypeqmfi5rs9un.webp",
      email: "landtick99@gmail.com",
      phone: "0859106962315",
    },
    shift_id: "f05b0045-c7ab-4160-9b87-7a1739be3b84",
    shift: {
      id: "f05b0045-c7ab-4160-9b87-7a1739be3b84",
      shift_number: "SH-20260721-0002",
    },
    customer_id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
    customer: {
      id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
      name: "POS Customer",
      company_name: null,
      email: null,
      address: null,
      phone: null,
    },
    cashier_id: "a3b31f88-2bdb-43a9-b18b-076834912283",
    cashier: {
      id: "a3b31f88-2bdb-43a9-b18b-076834912283",
      full_name: "Landtick",
    },
    currency: "IDR",
    subtotal: 5500000,
    tax_total: 0,
    total: 5500000,
    document_status: "posted",
    payment_status: "paid",
    paid_amount: 5500000,
    outstanding: 0,
    note: null,
    created_at: "2026-07-25T05:50:22.610Z",
    updated_at: "2026-07-25T05:50:52.396Z",
    is_pos: true,
    is_compliment: false,
    is_tax_inclusive: false,
    sales_invoice_items: [
      {
        id: "71f20ba4-746f-43a9-be82-67086c20a9e5",
        product_id: "5e557e4a-2f5b-411a-87fd-5c58e2a9999f",
        product: {
          id: "5e557e4a-2f5b-411a-87fd-5c58e2a9999f",
          name: 'Macbook Pro 2017 15" 16/512',
          sku: "SKU/00001",
          images: [
            "https://res.cloudinary.com/dwzhb0ozu/image/upload/v1777647195/products/x0zicqy20x8lhgxgm5th.webp",
          ],
          purchase_price: 4000000,
          sale_price: 5500000,
          is_stock_tracked: false,
          can_be_purchased: true,
          can_be_sold: true,
          sell_account_id: "2a68e875-3599-456a-b31f-124d1250cd0f",
          purchase_account_id: "6f67fd56-4487-4169-ada7-98c330efac59",
          track_account_id: "b2e18e99-080e-4df7-93ea-bbbdad631d58",
          product_category: {
            id: "0459f2b7-0cc5-4cd3-8c10-134e97a7412b",
            name: "Elektronik",
          },
          unit: {
            id: "5c6cb1f1-1b03-41b6-8c4b-90cb12118317",
            name: "Pcs",
            code: "Pcs",
          },
        },
        description: 'Macbook Pro 2017 15" 16/512',
        quantity: 1,
        unit_price: 5500000,
        discount: 0,
        tax_id: null,
        tax: null,
        line_total: 5500000,
        is_compliment: false,
      },
    ],
    transaction_fees: [],
    additional_discounts: [],
    payments: [
      {
        id: "bed418a8-ddec-4a46-a118-f358d85cfc87",
        method: "Cash (Tunai)",
        amount: 5500000,
        account_id: "e58b1d05-39b3-44a3-880c-d9a8a58e144b",
        account: {
          id: "e58b1d05-39b3-44a3-880c-d9a8a58e144b",
          name: "Kas",
        },
        reference_no: "IP/00053",
        note: null,
        payment_date: "2026-07-25T00:00:00.000Z",
      },
    ],
  },
  {
    id: "ce1969fa-c762-4809-aec3-dcd1c8c4e300",
    invoice_number: "SI/00077",
    invoice_date: "2026-07-21T00:00:00.000Z",
    company_id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
    company: {
      id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
      name: "Landtick Company",
      address: "Sleman, Yogyakarta",
      logo_url:
        "https://res.cloudinary.com/dwzhb0ozu/image/upload/v1778083818/companies/ao1jxojypeqmfi5rs9un.webp",
      email: "landtick99@gmail.com",
      phone: "0859106962315",
    },
    shift_id: "f05b0045-c7ab-4160-9b87-7a1739be3b84",
    shift: {
      id: "f05b0045-c7ab-4160-9b87-7a1739be3b84",
      shift_number: "SH-20260721-0002",
    },
    customer_id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
    customer: {
      id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
      name: "POS Customer",
      company_name: null,
      email: null,
      address: null,
      phone: null,
    },
    cashier_id: "a3b31f88-2bdb-43a9-b18b-076834912283",
    cashier: {
      id: "a3b31f88-2bdb-43a9-b18b-076834912283",
      full_name: "Landtick",
    },
    currency: "IDR",
    subtotal: 15000,
    tax_total: 0,
    total: 15000,
    document_status: "posted",
    payment_status: "paid",
    paid_amount: 15000,
    outstanding: 0,
    note: null,
    created_at: "2026-07-21T04:04:04.073Z",
    updated_at: "2026-07-21T04:04:44.540Z",
    is_pos: true,
    is_compliment: false,
    is_tax_inclusive: false,
    sales_invoice_items: [
      {
        id: "40318f4b-284c-4e88-b439-3e3fe6d58cfa",
        product_id: "7509a138-313c-45fd-9403-6197c869b6e1",
        product: {
          id: "7509a138-313c-45fd-9403-6197c869b6e1",
          name: "Paket Produk A",
          sku: "SKU/00011",
          images: [],
          purchase_price: 0,
          sale_price: 15000,
          is_stock_tracked: false,
          can_be_purchased: false,
          can_be_sold: true,
          sell_account_id: "2a68e875-3599-456a-b31f-124d1250cd0f",
          purchase_account_id: null,
          track_account_id: null,
          product_category: {
            id: "30c994c1-82bf-48d1-81e7-ed47a80a6936",
            name: "F&B",
          },
          unit: {
            id: "5c6cb1f1-1b03-41b6-8c4b-90cb12118317",
            name: "Pcs",
            code: "Pcs",
          },
        },
        description: "Paket Produk A",
        quantity: 1,
        unit_price: 15000,
        discount: 0,
        tax_id: null,
        tax: null,
        line_total: 15000,
        is_compliment: false,
      },
    ],
    transaction_fees: [],
    additional_discounts: [],
    payments: [
      {
        id: "8498b942-5625-4fd3-ac9e-ba8826128bbe",
        method: "Qris Dana",
        amount: 15000,
        account_id: "bc736afc-c23c-4e3e-9c1c-551c18239e2c",
        account: {
          id: "bc736afc-c23c-4e3e-9c1c-551c18239e2c",
          name: "Rekening Bank",
        },
        reference_no: "IP/00052",
        note: "Payment for SI/00077",
        payment_date: "2026-07-21T00:00:00.000Z",
      },
    ],
  },
  {
    id: "455e338d-e329-48a8-83af-fa3e8db65a91",
    invoice_number: "SI/00076",
    invoice_date: "2026-07-19T00:00:00.000Z",
    company_id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
    company: {
      id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
      name: "Landtick Company",
      address: "Sleman, Yogyakarta",
      logo_url:
        "https://res.cloudinary.com/dwzhb0ozu/image/upload/v1778083818/companies/ao1jxojypeqmfi5rs9un.webp",
      email: "landtick99@gmail.com",
      phone: "0859106962315",
    },
    shift_id: "b408fe7e-8f2f-4957-9f4c-c1906aa2c769",
    shift: {
      id: "b408fe7e-8f2f-4957-9f4c-c1906aa2c769",
      shift_number: "SH-20260702-0002",
    },
    customer_id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
    customer: {
      id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
      name: "POS Customer",
      company_name: null,
      email: null,
      address: null,
      phone: null,
    },
    cashier_id: "a3b31f88-2bdb-43a9-b18b-076834912283",
    cashier: {
      id: "a3b31f88-2bdb-43a9-b18b-076834912283",
      full_name: "Landtick",
    },
    currency: "IDR",
    subtotal: 15000,
    tax_total: 1650,
    total: 16650,
    document_status: "posted",
    payment_status: "paid",
    paid_amount: 20000,
    outstanding: 0,
    note: null,
    created_at: "2026-07-18T23:36:24.743Z",
    updated_at: "2026-07-18T23:36:30.918Z",
    is_pos: true,
    is_compliment: false,
    is_tax_inclusive: false,
    sales_invoice_items: [
      {
        id: "4a0d8b72-a9ab-4195-93eb-92fc98480c60",
        product_id: "7509a138-313c-45fd-9403-6197c869b6e1",
        product: {
          id: "7509a138-313c-45fd-9403-6197c869b6e1",
          name: "Paket Produk A",
          sku: "SKU/00011",
          images: [],
          purchase_price: 0,
          sale_price: 15000,
          is_stock_tracked: false,
          can_be_purchased: false,
          can_be_sold: true,
          sell_account_id: "2a68e875-3599-456a-b31f-124d1250cd0f",
          purchase_account_id: null,
          track_account_id: null,
          product_category: {
            id: "30c994c1-82bf-48d1-81e7-ed47a80a6936",
            name: "F&B",
          },
          unit: {
            id: "5c6cb1f1-1b03-41b6-8c4b-90cb12118317",
            name: "Pcs",
            code: "Pcs",
          },
        },
        description: "Paket Produk A",
        quantity: 1,
        unit_price: 15000,
        discount: 0,
        tax_id: "d26a1f01-c24f-4e66-b624-4a2134d5fa23",
        tax: {
          id: "d26a1f01-c24f-4e66-b624-4a2134d5fa23",
          name: "PPN 11%",
          rate: 11,
        },
        line_total: 15000,
        is_compliment: false,
      },
    ],
    transaction_fees: [],
    additional_discounts: [],
    payments: [
      {
        id: "84d9af8c-8b88-40f5-bfc5-d0581ac65aa8",
        method: "Cash (Tunai)",
        amount: 20000,
        account_id: "e58b1d05-39b3-44a3-880c-d9a8a58e144b",
        account: {
          id: "e58b1d05-39b3-44a3-880c-d9a8a58e144b",
          name: "Kas",
        },
        reference_no: "IP/00051",
        note: null,
        payment_date: "2026-07-18T00:00:00.000Z",
      },
    ],
  },
  {
    id: "9e94cbf7-3ba4-456f-a562-c097640410ff",
    invoice_number: "SI/00074",
    invoice_date: "2026-07-18T00:00:00.000Z",
    company_id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
    company: {
      id: "bb007318-c4a5-4a81-9518-d8260685bfc5",
      name: "Landtick Company",
      address: "Sleman, Yogyakarta",
      logo_url:
        "https://res.cloudinary.com/dwzhb0ozu/image/upload/v1778083818/companies/ao1jxojypeqmfi5rs9un.webp",
      email: "landtick99@gmail.com",
      phone: "0859106962315",
    },
    shift_id: "b408fe7e-8f2f-4957-9f4c-c1906aa2c769",
    shift: {
      id: "b408fe7e-8f2f-4957-9f4c-c1906aa2c769",
      shift_number: "SH-20260702-0002",
    },
    customer_id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
    customer: {
      id: "1cadb635-e5ea-4f2d-8f25-e0e8f639bb25",
      name: "POS Customer",
      company_name: null,
      email: null,
      address: null,
      phone: null,
    },
    cashier_id: "a3b31f88-2bdb-43a9-b18b-076834912283",
    cashier: {
      id: "a3b31f88-2bdb-43a9-b18b-076834912283",
      full_name: "Landtick",
    },
    currency: "IDR",
    subtotal: 15000,
    tax_total: 0,
    total: 15000,
    document_status: "posted",
    payment_status: "paid",
    paid_amount: 20000,
    outstanding: 0,
    note: null,
    created_at: "2026-07-18T05:36:46.900Z",
    updated_at: "2026-07-18T05:36:53.586Z",
    is_pos: true,
    is_compliment: false,
    is_tax_inclusive: false,
    sales_invoice_items: [
      {
        id: "0b327ac1-0a7c-4b62-865c-9c8de6ba1983",
        product_id: "7509a138-313c-45fd-9403-6197c869b6e1",
        product: {
          id: "7509a138-313c-45fd-9403-6197c869b6e1",
          name: "Paket Produk A",
          sku: "SKU/00011",
          images: [],
          purchase_price: 0,
          sale_price: 15000,
          is_stock_tracked: false,
          can_be_purchased: false,
          can_be_sold: true,
          sell_account_id: "2a68e875-3599-456a-b31f-124d1250cd0f",
          purchase_account_id: null,
          track_account_id: null,
          product_category: {
            id: "30c994c1-82bf-48d1-81e7-ed47a80a6936",
            name: "F&B",
          },
          unit: {
            id: "5c6cb1f1-1b03-41b6-8c4b-90cb12118317",
            name: "Pcs",
            code: "Pcs",
          },
        },
        description: "Paket Produk A",
        quantity: 1,
        unit_price: 15000,
        discount: 0,
        tax_id: null,
        tax: null,
        line_total: 15000,
        is_compliment: false,
      },
    ],
    transaction_fees: [],
    additional_discounts: [],
    payments: [
      {
        id: "e9e367da-381b-4f75-9d60-2621c68d0587",
        method: "Cash (Tunai)",
        amount: 20000,
        account_id: "e58b1d05-39b3-44a3-880c-d9a8a58e144b",
        account: {
          id: "e58b1d05-39b3-44a3-880c-d9a8a58e144b",
          name: "Kas",
        },
        reference_no: "IP/00050",
        note: null,
        payment_date: "2026-07-18T00:00:00.000Z",
      },
    ],
  },
];
// ========================================
// TUGAS JAVASCRIPT
// Destructuring, Function, Rest Parameter
// Nama : Putra Rizki
// ========================================


// ========================================
// DATA TRANSAKSI DARI JSON
// ========================================

let transactions = [];


// ========================================
// ELEMENT HTML
// ========================================

const transactionTable =
    document.getElementById("transactionTable");

const totalInvoiceElement =
    document.getElementById("totalInvoice");

const totalPendapatanElement =
    document.getElementById("totalPendapatan");

const invoicePaidElement =
    document.getElementById("invoicePaid");

const searchInput =
    document.getElementById("searchInvoice");

const btnTambah =
    document.getElementById("btnTambah");

const btnRefresh =
    document.getElementById("btnRefresh");

const invoiceDetail =
    document.getElementById("invoiceDetail");


// ========================================
// FUNCTION LOAD JSON
// ========================================

async function loadTransactions() {

    try {

        const response =
            await fetch("./transactions.json");


        if (!response.ok) {

            throw new Error(
                "File transaksi.json tidak ditemukan."
            );

        }


        transactions =
            await response.json();


        console.log(
            "Data transaksi berhasil dimuat."
        );


        console.log(
            transactions
        );


        // Jalankan program setelah JSON selesai dimuat

        tampilkanKeConsole();

        tampilData(transactions);

        tampilDashboard(transactions);


    } catch (error) {

        console.error(
            "Gagal memuat transaksi:",
            error
        );


        alert(
            "Gagal memuat data transaksi.json"
        );

    }

}


// ========================================
// FUNCTION FORMAT RUPIAH
// ========================================

function formatRupiah(angka) {

    return new Intl.NumberFormat("id-ID", {

        style: "currency",

        currency: "IDR",

        maximumFractionDigits: 0

    }).format(
        Number(angka) || 0
    );

}


// ========================================
// FUNCTION FORMAT TANGGAL
// ========================================

function formatTanggal(tanggal) {

    return new Date(
        tanggal
    ).toLocaleDateString(
        "id-ID",
        {
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );

}


// ========================================
// DESTRUCTURING DATA TRANSAKSI
// ========================================

function tampilkanKeConsole() {

    console.log(
        "========== DAFTAR INVOICE =========="
    );


    transactions.forEach(
        (transaction, index) => {

            const {

                invoice_number,

                invoice_date,

                subtotal,

                tax_total,

                total,

                payment_status,

                document_status,

                company: {
                    name: company_name
                },

                customer: {
                    name: customer_name
                },

                cashier: {
                    full_name: cashier_name
                },

                sales_invoice_items = [],

                payments = []

            } = transaction;


            console.log(
                `\nInvoice ${index + 1}`
            );

            console.log(
                "--------------------------------"
            );


            console.log(
                "No Invoice     :",
                invoice_number
            );


            console.log(
                "Tanggal        :",
                formatTanggal(invoice_date)
            );


            console.log(
                "Perusahaan     :",
                company_name
            );


            console.log(
                "Customer       :",
                customer_name
            );


            console.log(
                "Kasir          :",
                cashier_name
            );


            console.log(
                "Subtotal       :",
                formatRupiah(subtotal)
            );


            console.log(
                "Pajak          :",
                formatRupiah(tax_total)
            );


            console.log(
                "Total          :",
                formatRupiah(total)
            );


            console.log(
                "Status Dokumen :",
                document_status
            );


            console.log(
                "Status Bayar   :",
                payment_status
            );


            console.log(
                "Produk:"
            );


            sales_invoice_items.forEach(
                (item) => {

                    const {

                        quantity,

                        unit_price,

                        line_total,

                        product: {
                            name
                        }

                    } = item;


                    console.log(
                        `- ${name}`
                    );


                    console.log(
                        `  Qty   : ${quantity}`
                    );


                    console.log(
                        `  Harga : ${formatRupiah(unit_price)}`
                    );


                    console.log(
                        `  Total : ${formatRupiah(line_total)}`
                    );

                }
            );


            console.log(
                "Pembayaran:"
            );


            payments.forEach(
                (payment) => {

                    const {
                        method,
                        amount
                    } = payment;


                    console.log(
                        `- ${method}`
                    );


                    console.log(
                        `  Nominal : ${formatRupiah(amount)}`
                    );

                }
            );

        }
    );

}


// ========================================
// FUNCTION TAMBAH TRANSACTION
// ========================================

function tambahTransaction(transaction) {

    const {

        id,

        invoice_number,

        invoice_date,

        subtotal,

        tax_total,

        total,

        payment_status,

        document_status,

        company,

        customer,

        cashier,

        sales_invoice_items = [],

        payments = []

    } = transaction;


    transactions.push({

        id,

        invoice_number,

        invoice_date,

        subtotal,

        tax_total,

        total,

        payment_status,

        document_status,

        company,

        customer,

        cashier,

        sales_invoice_items,

        payments

    });


    console.log(
        `Transaction ${invoice_number} berhasil ditambahkan.`
    );

}


// ========================================
// REST PARAMETER
// BULK DELETE
// ========================================

function bulkDeleteTransactionById(...ids) {

    ids.forEach(
        (id) => {

            const index =
                transactions.findIndex(
                    (transaction) =>
                        transaction.id === id
                );


            if (index !== -1) {

                const deleted =
                    transactions.splice(
                        index,
                        1
                    )[0];


                console.log(
                    `Transaction ${deleted.invoice_number} berhasil dihapus.`
                );

            } else {

                console.log(
                    `Transaction dengan ID ${id} tidak ditemukan.`
                );

            }

        }
    );

}


// ========================================
// HITUNG DASHBOARD
// ========================================

function tampilDashboard(data) {

    const totalInvoice =
        data.length;


    const totalPendapatan =
        data.reduce(
            (total, transaction) => {

                return total +
                    Number(
                        transaction.total || 0
                    );

            },
            0
        );


    const invoicePaid =
        data.filter(
            (transaction) => {

                return String(
                    transaction.payment_status || ""
                ).toLowerCase() === "paid";

            }
        ).length;


    totalInvoiceElement.textContent =
        totalInvoice;


    totalPendapatanElement.textContent =
        formatRupiah(
            totalPendapatan
        );


    invoicePaidElement.textContent =
        invoicePaid;

}


// ========================================
// TAMPILKAN DATA KE TABEL
// ========================================

function tampilData(data) {

    transactionTable.innerHTML = "";


    if (data.length === 0) {

        transactionTable.innerHTML = `

            <tr>

                <td
                    colspan="8"
                    style="text-align:center;"
                >
                    Data transaksi tidak ditemukan.
                </td>

            </tr>

        `;

        return;

    }


    data.forEach(
        (transaction, index) => {

            const row =
                document.createElement("tr");


            const status =
                String(
                    transaction.payment_status || ""
                ).toLowerCase();


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    <strong>
                        ${transaction.invoice_number}
                    </strong>
                </td>

                <td>
                    ${formatTanggal(
                        transaction.invoice_date
                    )}
                </td>

                <td>
                    ${transaction.customer?.name || "-"}
                </td>

                <td>
                    ${transaction.cashier?.full_name || "-"}
                </td>

                <td>
                    <strong>
                        ${formatRupiah(
                            transaction.total
                        )}
                    </strong>
                </td>

                <td>

                    <span class="${
                        status === "paid"
                            ? "paid"
                            : "unpaid"
                    }">

                        ${transaction.payment_status || "-"}

                    </span>

                </td>

                <td>

                    <button
                        class="btn-detail"
                        data-action="detail"
                        data-id="${transaction.id}"
                    >
                        Detail
                    </button>

                    <button
                        class="btn-delete"
                        data-action="delete"
                        data-id="${transaction.id}"
                    >
                        Hapus
                    </button>

                </td>

            `;


            transactionTable.appendChild(
                row
            );

        }
    );

}


// ========================================
// DETAIL TRANSAKSI
// ========================================

function tampilkanDetail(id) {

    const transaction =
        transactions.find(
            (item) =>
                item.id === id
        );


    if (!transaction) {

        invoiceDetail.innerHTML = `
            <p>Invoice tidak ditemukan.</p>
        `;

        return;

    }


    const {

        invoice_number,

        invoice_date,

        subtotal,

        tax_total,

        total,

        payment_status,

        document_status,

        company,

        customer,

        cashier,

        sales_invoice_items = [],

        payments = []

    } = transaction;


    invoiceDetail.innerHTML = `

        <h3>
            ${invoice_number}
        </h3>

        <p>
            <strong>Tanggal:</strong>
            ${formatTanggal(invoice_date)}
        </p>

        <p>
            <strong>Perusahaan:</strong>
            ${company?.name || "-"}
        </p>

        <p>
            <strong>Customer:</strong>
            ${customer?.name || "-"}
        </p>

        <p>
            <strong>Kasir:</strong>
            ${cashier?.full_name || "-"}
        </p>

        <p>
            <strong>Status Bayar:</strong>
            ${payment_status || "-"}
        </p>

        <p>
            <strong>Status Dokumen:</strong>
            ${document_status || "-"}
        </p>

        <p>
            <strong>Subtotal:</strong>
            ${formatRupiah(subtotal)}
        </p>

        <p>
            <strong>Pajak:</strong>
            ${formatRupiah(tax_total)}
        </p>

        <p>
            <strong>Total:</strong>
            ${formatRupiah(total)}
        </p>

        <hr>

        <h3>Produk</h3>

        <ul>

            ${
                sales_invoice_items.length > 0

                ?

                sales_invoice_items.map(
                    (item) => `

                        <li>

                            <strong>
                                ${item.product?.name || "-"}
                            </strong>

                            <br>

                            Quantity:
                            ${item.quantity}

                            <br>

                            Harga:
                            ${formatRupiah(
                                item.unit_price
                            )}

                            <br>

                            Total:
                            ${formatRupiah(
                                item.line_total
                            )}

                        </li>

                    `
                ).join("")

                :

                "<li>Tidak ada produk.</li>"
            }

        </ul>

        <hr>

        <h3>Pembayaran</h3>

        <ul>

            ${
                payments.length > 0

                ?

                payments.map(
                    (payment) => `

                        <li>

                            Metode:
                            ${payment.method || "-"}

                            <br>

                            Nominal:
                            ${formatRupiah(
                                payment.amount
                            )}

                        </li>

                    `
                ).join("")

                :

                "<li>Tidak ada pembayaran.</li>"
            }

        </ul>

    `;

}


// ========================================
// EVENT DETAIL DAN HAPUS
// ========================================

transactionTable.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                "button"
            );


        if (!button) {
            return;
        }


        const id =
            button.dataset.id;


        const action =
            button.dataset.action;


        if (action === "detail") {

            tampilkanDetail(id);

        }


        if (action === "delete") {

            const transaction =
                transactions.find(
                    (item) =>
                        item.id === id
                );


            if (!transaction) {
                return;
            }


            const yakin =
                confirm(
                    `Hapus invoice ${transaction.invoice_number}?`
                );


            if (!yakin) {
                return;
            }


            bulkDeleteTransactionById(
                id
            );


            tampilData(
                transactions
            );


            tampilDashboard(
                transactions
            );


            invoiceDetail.innerHTML = `

                <p>

                    Invoice
                    <strong>
                        ${transaction.invoice_number}
                    </strong>

                    berhasil dihapus.

                </p>

            `;

        }

    }
);


// ========================================
// TOMBOL TAMBAH
// ========================================

btnTambah.addEventListener(
    "click",
    function () {

        const invoiceNumber =
            prompt(
                "Masukkan nomor invoice:",
                "SI/00080"
            );


        if (!invoiceNumber) {
            return;
        }


        const customerName =
            prompt(
                "Masukkan nama customer:",
                "Putra Rizki"
            );


        if (!customerName) {
            return;
        }


        const totalInput =
            prompt(
                "Masukkan total transaksi:",
                "500000"
            );


        const total =
            Number(totalInput);


        if (
            !Number.isFinite(total) ||
            total < 0
        ) {

            alert(
                "Total transaksi tidak valid."
            );

            return;

        }


        const newTransaction = {

            id:
                crypto.randomUUID(),

            invoice_number:
                invoiceNumber,

            invoice_date:
                new Date().toISOString(),

            subtotal:
                total,

            tax_total:
                0,

            total:
                total,

            document_status:
                "posted",

            payment_status:
                "paid",

            paid_amount:
                total,

            outstanding:
                0,

            currency:
                "IDR",

            company: {

                name:
                    "Landtick Company"

            },

            customer: {

                name:
                    customerName

            },

            cashier: {

                full_name:
                    "Admin"

            },

            sales_invoice_items: [],

            transaction_fees: [],

            additional_discounts: [],

            payments: [

                {

                    method:
                        "Cash",

                    amount:
                        total

                }

            ]

        };


        tambahTransaction(
            newTransaction
        );


        tampilData(
            transactions
        );


        tampilDashboard(
            transactions
        );


        alert(
            `Invoice ${invoiceNumber} berhasil ditambahkan.`
        );

    }
);


// ========================================
// SEARCH
// ========================================

searchInput.addEventListener(
    "input",
    function () {

        const keyword =
            searchInput.value
                .toLowerCase()
                .trim();


        const hasil =
            transactions.filter(
                (transaction) => {

                    const invoice =
                        transaction.invoice_number
                            ?.toLowerCase() || "";


                    const customer =
                        transaction.customer?.name
                            ?.toLowerCase() || "";


                    const cashier =
                        transaction.cashier?.full_name
                            ?.toLowerCase() || "";


                    return (

                        invoice.includes(keyword) ||

                        customer.includes(keyword) ||

                        cashier.includes(keyword)

                    );

                }
            );


        tampilData(
            hasil
        );


        tampilDashboard(
            hasil
        );

    }
);


// ========================================
// TOMBOL REFRESH
// ========================================

btnRefresh.addEventListener(
    "click",
    function () {

        searchInput.value = "";


        tampilData(
            transactions
        );


        tampilDashboard(
            transactions
        );


        invoiceDetail.innerHTML = `

            <p>

                Klik tombol
                <strong>Detail</strong>
                untuk melihat informasi invoice.

            </p>

        `;

    }
);


// ========================================
// LOAD DATA JSON
// ========================================

// INI YANG MENJALANKAN SEMUANYA

loadTransactions();


// ========================================
// SELESAI
// ========================================

console.log(
    "========== PROGRAM SELESAI =========="
);