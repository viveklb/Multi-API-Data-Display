const output = document.getElementById("output");
const btn = document.getElementById("fetchBtn");

// Function to create and display table
function createTable(title, data, columns) {

    let section = document.createElement("div");
    section.classList.add("section");

    let heading = document.createElement("h2");
    heading.textContent = title;

    let table = document.createElement("table");

    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");

    columns.forEach(col => {
        let th = document.createElement("th");
        th.textContent = col;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);

    let tbody = document.createElement("tbody");

    data.slice(0, 5).forEach(item => {

        let row = document.createElement("tr");

        columns.forEach(col => {

            let td = document.createElement("td");

            td.textContent = item[col];

            row.appendChild(td);
        });

        tbody.appendChild(row);
    });

    table.appendChild(thead);
    table.appendChild(tbody);

    section.appendChild(heading);
    section.appendChild(table);

    output.appendChild(section);
}

// Promise API 1
function PromiseAPI1() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            fetch("https://dummyjson.com/posts")
                .then(response => response.json())
                .then(data => {

                    createTable(
                        "Posts Data",
                        data.posts,
                        ["id", "title"]
                    );

                    resolve(true);
                })
                .catch(reject);

        }, 1000);
    });
}

// Promise API 2
function PromiseAPI2() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            fetch("https://dummyjson.com/products")
                .then(response => response.json())
                .then(data => {

                    createTable(
                        "Products Data",
                        data.products,
                        ["id", "title"]
                    );

                    resolve(true);
                })
                .catch(reject);

        }, 2000);
    });
}

// Promise API 3
function PromiseAPI3() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            fetch("https://dummyjson.com/todos")
                .then(response => response.json())
                .then(data => {

                    createTable(
                        "Todos Data",
                        data.todos,
                        ["id", "todo"]
                    );

                    resolve(true);
                })
                .catch(reject);

        }, 3000);
    });
}

// Button Click Event
btn.addEventListener("click", () => {

    output.innerHTML = "";

    PromiseAPI1()

        .then((result) => {

            if (result) {
                return PromiseAPI2();
            }

        })

        .then((result) => {

            if (result) {
                return PromiseAPI3();
            }

        })

        .then(() => {

            console.log("All APIs Loaded Successfully");

        })

        .catch((error) => {

            console.error(error);

        });
});