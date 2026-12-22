//function addition(a = 10, b = 20) {
  //  console.log("Addition: " + (a + b));
//}
//addition(5, 15);
//addition();
//addition(50);
//addition(40);
//addition(undefined,80);
//addition(10,undefined);


/**function add(...number)
{
    console.log(number);
}
add(10,20);
add(10,20,30);
add(10,20,30,40);
add(100,200,300,400,500); 

function student(name, age, ...subjects) {

    console.log("Student Name: " + name);

    console.log("Student Age: " + age);

    console.log("Subjects: ", subjects);

}

student("Rahul", 25, "Java", "JavaScript", "SQL", "Testing");
**/


function verifyPages(...pageNames) {

    pageNames.forEach((pageName) => {

        console.log("Verifying Page: " + pageName);

    });

}

verifyPages("Login Page", "Dashboard", "Profile", "Cart");





