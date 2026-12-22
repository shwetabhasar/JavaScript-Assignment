// Error Handling

/**try
{
    let country="India";
    console.log(country);
}
catch(error)
{
    console.log("Somthing went wrong");
}
**/







function getData() {

    return new Promise((resolve, reject) => {

        reject("Data not found");

    });
}

getData()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });