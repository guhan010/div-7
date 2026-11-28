// fetch("https://fakestoreapi.com/products")
//   .then((res) => res.json())
//   .then((data) => {
//     console.log(data);
//     data.map((ele, index) => {
//       addProduct(ele.image, ele.title, ele.price);
//     });
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// async function dataFetching() {
//   let response = await fetch("https://fakestoreapi.com/products");
//   let data = await response.json();
//   data.map((ele, index) => {
//     addProduct(ele.image, ele.title, ele.price);
//   });
// }
// dataFetching();
// function addProduct(img, title, price) {
//   let divEle = document.createElement("div");
//   let imgEle = document.createElement("img");
//   let titleEle = document.createElement("h2");
//   let priceEle = document.createElement("h3");
//   let buttonEle = document.createElement("button");
//   imgEle.setAttribute("src", img);
//   titleEle.textContent = title;
//   priceEle.textContent = price;
//   buttonEle.textContent = "Add to cart";
//   divEle.append(imgEle, titleEle, priceEle, buttonEle);
//   divEle.setAttribute("class", "productBox");
//   let container = document.querySelector(".container");
//   container.append(divEle);
// }
function increament() {
  let countElement = document.querySelector("span");
  let count = parseInt(countElement.innerHTML);
  count = count + 1;
  countElement.innerHTML = count;
}
let button = document.querySelector("button");
button.addEventListener("click", increament);
