
let editingExpenseId = null;

let allExpenses = [];

const form = document.getElementById("expenseForm");

form.addEventListener("submit", async function(event){

    event.preventDefault();

    const expenseData = {

        title: document.getElementById("title").value,

        amount: parseFloat(
            document.getElementById("amount").value
        ),

        category: document.getElementById("category").value,

        date: document.getElementById("date").value
    };

    if(editingExpenseId === null){

        await fetch("/add-expense", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(expenseData)
        });
    }

    else{

        await fetch(`/update-expense/${editingExpenseId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(expenseData)
        });

        editingExpenseId = null;
    }

    loadExpenses();

    form.reset();
});



async function loadExpenses(){

    const response = await fetch("/expenses");

    const expenses = await response.json();

    allExpenses = expenses;

    const table =
        document.getElementById("expenseTable");

    table.innerHTML = "";

    let total = 0;

    const categoryTotals = {};



    expenses.forEach(expense => {

        total += expense.amount;



        if(categoryTotals[expense.category]){

            categoryTotals[expense.category]
            += expense.amount;
        }

        else{

            categoryTotals[expense.category]
            = expense.amount;
        }



        table.innerHTML += `

        <tr>

            <td>${expense.id}</td>

            <td>${expense.title}</td>

            <td>₹${expense.amount}</td>

            <td>${expense.category}</td>

            <td>${expense.date}</td>

            <td>

                <button
                    class="btn btn-warning btn-sm me-2"
                    onclick="editExpense(
                        ${expense.id},
                        '${expense.title}',
                        ${expense.amount},
                        '${expense.category}',
                        '${expense.date}'
                    )"
                >
                    Edit
                </button>



                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteExpense(${expense.id})"
                >
                    Delete
                </button>

            </td>

        </tr>

        `;
    });



    document.getElementById("totalExpenses")
    .innerText = `₹${total}`;



    const categoryCards =
        document.getElementById("categoryCards");

    categoryCards.innerHTML = "";



    for(let category in categoryTotals){

        categoryCards.innerHTML += `

        <div class="dashboard-card">

            <h2>${category} Expenses</h2>

            <p>₹${categoryTotals[category]}</p>

        </div>

        `;
    }
}



async function deleteExpense(id){

    await fetch(`/delete-expense/${id}`, {

        method: "DELETE"
    });

    loadExpenses();
}



function editExpense(id, title, amount, category, date){

    editingExpenseId = id;

    document.getElementById("title").value = title;

    document.getElementById("amount").value = amount;

    document.getElementById("category").value = category;

    document.getElementById("date").value = date;
}



function generateFullBill(){

    let rows = "";

    let grandTotal = 0;



    allExpenses.forEach(expense => {

        grandTotal += expense.amount;

        rows += `

        <tr>

            <td>${expense.title}</td>

            <td>${expense.category}</td>

            <td>${expense.date}</td>

            <td>₹${expense.amount}</td>

        </tr>

        `;
    });



    const invoiceNumber =
        "INV-" + Math.floor(Math.random() * 100000);

    const currentDate =
        new Date().toLocaleString();



    const billWindow =
        window.open("", "", "width=1000,height=800");



    billWindow.document.write(`

    <html>

    <head>

        <title>Expense Invoice</title>

        <style>

            body{
                font-family: Arial;
                background:#f4f4f4;
                padding:20px;
            }

            .invoice{
                background:white;
                width:900px;
                margin:auto;
                padding:30px;
                border-radius:10px;
                border:2px solid #007bff;
            }

            .header{
                display:flex;
                justify-content:space-between;
                align-items:center;
                border-bottom:2px solid #007bff;
                padding-bottom:10px;
            }

            .header h1{
                color:#007bff;
            }

            table{
                width:100%;
                border-collapse:collapse;
                margin-top:20px;
            }

            table, th, td{
                border:1px solid #ccc;
            }

            th{
                background:#007bff;
                color:white;
                padding:10px;
            }

            td{
                padding:10px;
                text-align:center;
            }

            .total{
                margin-top:20px;
                text-align:right;
                font-size:24px;
                font-weight:bold;
                color:green;
            }

            .btn{
                margin-top:30px;
                padding:12px 25px;
                background:#007bff;
                color:white;
                border:none;
                border-radius:5px;
                cursor:pointer;
                font-size:18px;
            }

        </style>

    </head>

    <body>

        <div class="invoice">

            <div class="header">

                <div>

                    <h1>Expense Tracker</h1>

                    <p>Expense Management Invoice</p>

                </div>

                <div>

                    <h3>Invoice</h3>

                </div>

            </div>



            <p>
                <strong>Invoice No:</strong>
                ${invoiceNumber}
            </p>

            <p>
                <strong>Date:</strong>
                ${currentDate}
            </p>



            <table>

                <tr>

                    <th>Title</th>

                    <th>Category</th>

                    <th>Date</th>

                    <th>Amount</th>

                </tr>

                ${rows}

            </table>



            <div class="total">

                Grand Total: ₹${grandTotal}

            </div>



            <button
                class="btn"
                onclick="window.print()"
            >

                Print / Save PDF

            </button>

        </div>

    </body>

    </html>

    `);

    billWindow.document.close();
}



loadExpenses();