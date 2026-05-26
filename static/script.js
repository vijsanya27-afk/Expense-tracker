let editingExpenseId = null;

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



    else {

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

    const table = document.getElementById("expenseTable");

    table.innerHTML = "";

    let total = 0;

    let foodTotal = 0;

    let shoppingTotal = 0;

    expenses.forEach(expense => {

        total += expense.amount;

        if(expense.category.toLowerCase().includes("food")){

            foodTotal += expense.amount;
        }

        if(expense.category.toLowerCase().includes("shopping")){

            shoppingTotal += expense.amount;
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



    document.getElementById("totalExpenses").innerText =
        `₹${total}`;

    document.getElementById("foodExpenses").innerText =
        `₹${foodTotal}`;

    document.getElementById("shoppingExpenses").innerText =
        `₹${shoppingTotal}`;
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

loadExpenses();