/** 
function studentInfo() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Rahul");
        }, 5000);
    });
}

async function viewStudent() {
    console.log("Fetching student name...");

    let name = await studentInfo();

    console.log("Student Name:", name);
}

viewStudent();
**/



function getCompanyDetails() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            let company = {
                name: "Capgemini",
                city: "Pune",
                department: "IT",
                employees: 1000
            };

            resolve(company);

        }, 5000);
    });
}

async function displayCompany() {

    console.log("Fetching company details...");

    let details = await getCompanyDetails();

    console.log("Company Name:", details.name);
    console.log("City:", details.city);
    console.log("Department:", details.department);
    console.log("Employees:", details.employees);
}

displayCompany();