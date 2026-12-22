/**let a=21;
let b=20;
let result=a+b;
console.log("Addition is : ",result);



let myPromise = new Promise(function(resolve, reject) 
{

    setTimeout(function() 
    {

        resolve("Data received successfully");

    },11000);

});

myPromise.then(function(result) 
{

    console.log(result);

});


let age = 20;

let checkAge = new Promise(function(resolve, reject) {

    if (age >= 18) {
        resolve("Eligible for Voting");
    } else {
        reject("Not Eligible for Voting");
    }

});

checkAge
.then(function(result) {
    console.log(result);
})
.catch(function(error) {
    console.log(error);
});

**/







function candidateInfo() {

    return new Promise(function(resolve, reject) {

        setTimeout(function() {

            let employee = {
                id: 101,
                name: "Rohit",
                department: "Testing",
                salary: 70000
            };

            resolve(employee);

        }, 2000);

    });

}

console.log("Fetching Employee Details...");

candidateInfo()

.then(function(data) {

    console.log("Employee ID:", data.id);
    console.log("Employee Name:", data.name);
    console.log("Department:", data.department);
    console.log("Salary:", data.salary);

})

.catch(function(error) {

    console.log(error);

});