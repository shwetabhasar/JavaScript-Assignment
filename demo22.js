/**function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received successfully");
        }, 2000);
    });
}

async function displayData() {
    console.log("Start");

    let result = await getData();

    console.log(result);
    
    console.log("End");
    setTimeout(() => {
            console.log("Data received successfully");
        }, 10000);
}

displayData(); **/






function getStudentName() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Swapnu");
        }, 10000);
    });
}

async function displayStudent() {
    console.log("Waiting for student name...");

    let name = await getStudentName();

    console.log("Student Name:", name);
    console.log("end...");
}

displayStudent();
