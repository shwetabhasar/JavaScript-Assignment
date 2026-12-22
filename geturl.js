async function getProduct() {
try {
const response = await fetch(
"https://jsonplaceholder.typicode.com/posts/1"
);
if (!response.ok) {
throw new Error("Request failed");
}
const product = await response.json();
console.log(product);
} catch (error) {
console.log("Error:", error.message);
} finally {
console.log("Request finished");
}
}
getProduct();