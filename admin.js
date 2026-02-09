const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const imgInput = document.getElementById("img");
const list = document.getElementById("list");

let adminProducts =
  JSON.parse(localStorage.getItem("adminProducts")) || [];

function renderList() {
  list.innerHTML = "";
  adminProducts.forEach((p, i) => {
    list.innerHTML += `
      <li>
        ${p.name} - ₹${p.price}
        <button onclick="removeProduct(${i})">Remove</button>
      </li>
    `;
  });
}

function addProduct() {
  if (!nameInput.value || !priceInput.value || !imgInput.value) {
    alert("Fill all fields");
    return;
  }

  adminProducts.push({
    name: nameInput.value,
    price: Number(priceInput.value),
    img: imgInput.value
  });

  localStorage.setItem("adminProducts", JSON.stringify(adminProducts));

  nameInput.value = "";
  priceInput.value = "";
  imgInput.value = "";

  renderList();
}

function removeProduct(i) {
  adminProducts.splice(i, 1);
  localStorage.setItem("adminProducts", JSON.stringify(adminProducts));
  renderList();
}

renderList();
