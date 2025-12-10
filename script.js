window.onload = function () {
    const tableList = {
        "projects": [
            {
                "projectName": "Travel app design",
                "customer": "Jacob Jones",
                "sentDate": "28 Oct 2022",
                "amount": "$ 240.90",
                "status": "SENT"
            },
            {
                "projectName": "UX Research for Event management app",
                "customer": "Wade Warren",
                "sentDate": "18 Oct 2022",
                "amount": "$ 120.00",
                "status": "DRAFT"
            },
            {
                "projectName": "Redesign – Food delivery app",
                "customer": "Annette Black",
                "sentDate": "15 Oct 2022",
                "amount": "$ 351.00",
                "status": "PAID"
            },
            {
                "projectName": "Web App – Online Learning",
                "customer": "Cameron Williamson",
                "sentDate": "15 Oct 2022",
                "amount": "$ 240.90",
                "status": "PAID"
            },
            {
                "projectName": "Railway web casestudy",
                "customer": "Robert Fox",
                "sentDate": "13 Oct 2022",
                "amount": "$ 153.00",
                "status": "SENT"
            },
            {
                "projectName": "Responsive web design",
                "customer": "Floyd Miles",
                "sentDate": "06 Oct 2022",
                "amount": "$ 140.90",
                "status": "REJECTED"
            },
            {
                "projectName": "Music app design",
                "customer": "Theresa Webb",
                "sentDate": "04 Oct 2022",
                "amount": "$ 345.90",
                "status": "DRAFT"
            }
        ]
    }

    function setupMenuSwitch(selector) {
        document.querySelectorAll(selector).forEach(item => {
            item.addEventListener("click", () => {
                document.querySelectorAll(selector).forEach(li => {
                    li.classList.remove("active");

                    let name = li.getAttribute("data-icon");
                    li.querySelector("img").src = `assets/icons/${name}-off.svg`;
                });
                item.classList.add("active");
                let activeName = item.getAttribute("data-icon");
                item.querySelector("img").src = `assets/icons/${activeName}-on.svg`;
            });
        });
    }

    setupMenuSwitch(".menu li");
    setupMenuSwitch(".bottom-menu li");



    // ---------------- render all project into table ----------------
    function loadProjects() {
        const tbody = document.getElementById("projects-body");
        tbody.innerHTML = "";

        tableList.projects.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td style="font-family:'gilroy-bold'">${item.projectName}</td>
                <td style="font-family:'gilroy-medium'">${item.customer}</td>
                <td style="font-family:'gilroy-medium'">${item.sentDate}</td>
                <td style="font-family:'gilroy-bold'">${item.amount}</td>
                <td><span class="status ${item.status.toLowerCase()}">${item.status}</span></td>
            `;
            tbody.appendChild(row);
        });

        attachRowHighlight();
    }

    function attachRowHighlight() {
        const rows = document.querySelectorAll("#projects-body tr");
        rows.forEach(row => {
            row.addEventListener("click", () => {
                rows.forEach(r => r.classList.remove("active-row"));
                row.classList.add("active-row");
            });
        });
    }


    loadProjects();
};