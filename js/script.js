const plantes = [];

const dialog = document.getElementById("formDialogue");
const closeButton = document.getElementById("closeBtn");
const revealBtn = document.getElementById("addBtn");
const ajoutButton = document.getElementById("ajoutPlant");

revealBtn.addEventListener("click", () => {
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
  dialog.close();
});

const cardContainer = document.getElementById("plantsContainer");

function afficherPlants() {
  cardContainer.textContent = "";
  plantes.forEach((plant) => {
    const card = document.createElement("article");
    card.classList.add(
      "bg-white",
      "border",
      "border-gray-200",
      "rounded-xl",
      "overflow-hidden",
      "shadow-sm",
      "w-full",
      "max-w-sm",
    );
    cardContainer.appendChild(card);

    const image = document.createElement("img");
    image.src = plant.image;
    image.alt = plant.name;
    image.classList.add("w-full", "h-48", "object-cover");
    card.appendChild(image);

    const contentParent = document.createElement("div");
    contentParent.classList.add("p-5");
    card.appendChild(contentParent);

    const category = document.createElement("span");
    category.classList.add(
      "bg-green-100",
      "text-green-700",
      "rounded-full",
      "text-sm",
      "mb-5",
    );
    category.textContent = plant.category;
    contentParent.appendChild(category);

    const title = document.createElement("h3");
    title.textContent = plant.name;
    title.classList.add("text-xl", "font-bold", "text-gray-800");
    contentParent.appendChild(title);

    const scName = document.createElement("p");
    scName.textContent = plant.scientificName;
    scName.classList.add("text-gray-500", "italic", "text-sm", "mt-1");
    contentParent.appendChild(scName);

    const infosParent = document.createElement("div");
    infosParent.classList.add("grid", "grid-cols-2", "gap-4", "mt-5");
    contentParent.appendChild(infosParent);

    ///////////////////////////////////////////////////////////////

    const expoParent = document.createElement("div");
    infosParent.appendChild(expoParent);

    const expoStat = document.createElement("p");
    expoStat.classList.add("text-gray-500", "text-[14px]");
    expoStat.textContent = "Exposition";
    expoParent.appendChild(expoStat);

    const expoVal = document.createElement("p");
    expoVal.classList.add("font-medium", "text-gray-800");
    expoVal.textContent = plant.exposition;
    expoParent.appendChild(expoVal);

    ///////////////////////////////////////////////////////////////

    const waterParent = document.createElement("div");
    infosParent.appendChild(waterParent);

    const waterStat = document.createElement("p");
    waterStat.classList.add("text-gray-500", "text-[14px]");
    waterStat.textContent = "Arrosage";
    waterParent.appendChild(waterStat);

    const waterVal = document.createElement("p");
    waterVal.classList.add("font-medium", "text-gray-800");
    waterVal.textContent = plant.watering;
    waterParent.appendChild(waterVal);

    ///////////////////////////////////////////////////////////////

    const stockParent = document.createElement("div");
    infosParent.appendChild(stockParent);

    const stockStat = document.createElement("p");
    stockStat.classList.add("text-gray-500", "text-[14px]");
    stockStat.textContent = "Quantité";
    stockParent.appendChild(stockStat);

    const stockVal = document.createElement("p");
    stockVal.textContent = plant.quantity;
    if (plant.quantity < 5) {
      stockVal.classList.add("font-medium", "text-red-600");
    }
    stockVal.classList.add("font-medium", "text-gray-800");
    stockParent.appendChild(stockVal);

    ///////////////////////////////////////////////////////////////

    const priceParent = document.createElement("div");
    infosParent.appendChild(priceParent);

    const priceStat = document.createElement("p");
    priceStat.classList.add("text-gray-500", "text-[14px]");
    priceStat.textContent = "Prix unitaire";
    priceParent.appendChild(priceStat);

    const priceVal = document.createElement("p");
    priceVal.classList.add("font-bold", "text-green-700");
    priceVal.textContent = plant.price + " MAD";
    priceParent.appendChild(priceVal);

    /////////////////////////////////////////////////////////////

    const buttonParent = document.createElement("div");
    buttonParent.classList.add(
      "flex",
      "flex-col",
      "sm:flex-row",
      "gap-3",
      "mt-6",
    );
    contentParent.appendChild(buttonParent);

    const editBtn = document.createElement("button");
    editBtn.classList.add(
      "bg-green-700",
      "text-white",
      "px-4",
      "py-2",
      "rounded-lg",
      "flex-1",
    );
    editBtn.textContent = "Modifier";
    buttonParent.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add(
      "bg-red-100",
      "text-red-600",
      "px-4",
      "py-2",
      "rounded-lg",
      "flex-1",
    );
    deleteBtn.textContent = "Supprimer";
    buttonParent.appendChild(deleteBtn);
  });
}
afficherPlants();

async function fetchData() {
  try {
    const response = await fetch("./data/plants.json");
    const data = await response.json();
    plantes.push(...data.plants.slice(0, 21));
    console.log(data);
    afficherPlants(plantes);
  } catch (erreur) {
    alert("erreur");
  }
}
fetchData();

