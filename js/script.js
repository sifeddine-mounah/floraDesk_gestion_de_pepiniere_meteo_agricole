let plantes = [];

const dialog = document.getElementById("formDialogue");
const closeButton = document.getElementById("closeBtn");
const revealBtn = document.getElementById("addBtn");
const ajoutButton = document.getElementById("ajoutPlant");

const formulaire = document.getElementById("plantForm");
const nameInput = document.getElementById("plantName");
const scienceInput = document.getElementById("scientificName");
const categoryInput = document.getElementById("category");
const expoInput = document.getElementById("exposition");
const waterInput = document.getElementById("watering");
const stockInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("imageUrl").value;
const ajoutForm = document.getElementById("plantForm");

const selectCat = document.getElementById("categoryFilter");
const rechercheInput = document.getElementById("searchPlant");
const filtrCatInput = document.getElementById("categoryFilter");
const alphaTrInput = document.getElementById("sort");
const trierPrixInput = document.getElementById("sortPrix");
const trierStockInput = document.getElementById("sortStock");
const resetBtn = document.getElementById("reset");
const filterForm = document.getElementById("filtreForm");

const reference = document.getElementById("totalPlants");
const totalValue = document.getElementById("totalValue");

let idEnModification = null;

revealBtn.addEventListener("click", (e) => {
  e.preventDefault();
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
  dialog.close();
  ajoutForm.reset();
});

const cardContainer = document.getElementById("plantsContainer");

function afficherPlants(data) {
  cardContainer.textContent = "";

  data.forEach((plant) => {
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

    const badges = document.createElement("div");
    badges.classList.add("flex", "flex-col", "sm:flex-row", "gap-3", "mt-6");
    contentParent.appendChild(badges);

    const category = document.createElement("span");
    category.classList.add(
      "bg-green-100",
      "text-green-700",
      "rounded-full",
      "text-sm",
      "mb-5",
    );
    category.textContent = plant.category;
    badges.appendChild(category);

    const critique = document.createElement("span");
    critique.classList.add(
      "bg-red-100",
      "text-red-600",
      "rounded-full",
      "text-[14px]",
      "mb-5",
      "p-2.5",
    );
    critique.textContent = "Stock critique";
    critique.style.display = "none";
    badges.appendChild(critique);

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
    if (plant.quantity <= 5) {
      stockVal.classList.add("font-medium", "text-red-600");
      critique.style.display = "block";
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
    editBtn.classList.add("Modifier");
    editBtn.dataset.id = plant.id;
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
    deleteBtn.classList.add("Delete");
    deleteBtn.id = plant.id;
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

async function fetchData() {
  try {
    const response = await fetch("./data/plants.json");
    const data = await response.json();
    plantes.push(...data.plants);

    afficherPlants(plantes);
  } catch (erreur) {
    alert("erreur");
  }
}
fetchData();

const nameRegex = /^[A-Za-zÀ-ÿ\s'-]+$/;
const scienceRegex = /^[A-Za-zÀ-ÿ\s.-]+$/;

ajoutButton.addEventListener("click", (event) => {
  event.preventDefault();

  const nom = nameInput.value.trim();
  const science = scienceInput.value.trim();
  const categorie = categoryInput.value;
  const exposure = expoInput.value;
  const water = waterInput.value;
  const stock = Number(stockInput.value);
  const prix = Number(priceInput.value);
  const picture = imageInput.value;

  if (
    nom === "" ||
    science === "" ||
    categorie === "" ||
    exposure === "" ||
    water === "" ||
    stockInput.value === "" ||
    priceInput.value === ""
  ) {
    alert("Veuillez remplir correctement les champs");
    return;
  }

  if (!nameRegex.test(nom)) {
    alert("Nom de plante invalide");
    return;
  }

  if (!scienceRegex.test(science)) {
    alert("Nom scientifique invalide");
    return;
  }

  if (!Number.isInteger(prix) || prix <= 0) {
    alert("Veuillez saisir un prix valide");
    return;
  }

  if (!Number.isInteger(stock) || stock <= 0) {
    alert("Veuillez saisir une quantité valide");
    return;
  }
  if (idEnModification === null) {
    const newPlant = {
      id: `plt-0${plantes.length + 1}`,
      name: nom,
      scientificName: science,
      category: categorie,
      exposition: exposure,
      watering: water,
      quantity: stock,
      price: prix,
      image: picture,
    };
    plantes.unshift(newPlant);
    afficherPlants(plantes);
    ajoutForm.reset();
    dialog.close();
  } else {
    const selectedPlant = plantes.find(
      (plant) => plant.id === idEnModification,
    );

    selectedPlant.name = nom;
    selectedPlant.scientificName = science;
    selectedPlant.category = categorie;
    selectedPlant.exposition = exposure;
    selectedPlant.watering = water;
    selectedPlant.quantity = stock;
    selectedPlant.price = prix;
    selectedPlant.image = picture;

    idEnModification = null;

    afficherPlants(plantes);
    ajoutForm.reset();
    dialog.close();

    ajoutButton.textContent = "Ajouter Plante";
  }
});

cardContainer.addEventListener("click", function deleteCarte(event) {
  const target = event.target;
  if (event.target.classList.contains("Delete")) {
    // console.log("delete clicked");
    if (confirm("Etes vous sur de supprimer cette carte")) {
      plantes = plantes.filter((pla) => pla.id !== target.id);
      afficherPlants(plantes);
    }
  }
});

cardContainer.addEventListener("click", function editCarte(event) {
  if (event.target.classList.contains("Modifier")) {
    const id = event.target.dataset.id;

    const selectedPlant = plantes.find((plant) => plant.id === id);

    // console.log(selectedPlant);

    idEnModification = selectedPlant.id;

    nameInput.value = selectedPlant.name;
    scienceInput.value = selectedPlant.scientificName;
    categoryInput.value = selectedPlant.category;
    expoInput.value = selectedPlant.exposition;
    waterInput.value = selectedPlant.watering;
    stockInput.value = selectedPlant.quantity;
    priceInput.value = selectedPlant.price;
    imageInput.value = selectedPlant.image;

    dialog.showModal();
    ajoutButton.textContent = "Enregistrer les modifications";
  }
});

function recherche() {
  const recherche = rechercheInput.value.toLowerCase();
  // console.log(recherche);

  let result = plantes.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(recherche) ||
      plant.scientificName.toLowerCase().includes(recherche)
    );
  });
  afficherPlants(result);

  const selectCat = filtrCatInput.value.toLowerCase();

  const resultat = result.filter((plant) => {
    return plant.category.toLowerCase().includes(selectCat);
  });
  afficherPlants(resultat);
}

rechercheInput.addEventListener("input", () => {
  recherche();
});

filtrCatInput.addEventListener("change", () => {
  recherche();
});

function trier() {
  const trierPrix = trierPrixInput.value;
  const prixSelected = plantes.sort((a, b) => {
    if (trierPrix === "Croissant") {
      return a.price - b.price;
    } else if (trierPrix === "Décroissant") {
      return b.price - a.price;
    }
  });
  afficherPlants(prixSelected);

  const trierStock = trierStockInput.value;
  const selectedStock = prixSelected.sort((a, b) => {
    if (trierStock === "Croissant") {
      return a.quantity - b.quantity;
    } else if (trierStock === "Décroissant") {
      return b.quantity - a.quantity;
    }
  });
  afficherPlants(selectedStock);

  const trierAlpha = alphaTrInput.value;
  const selectedAlphab = prixSelected.sort((a,b) =>{
    if (trierAlpha === "A - Z") {
      return a.name.localeCompare(b.name)
    } else if (trierAlpha === "Z - A") {
      return b.name.localeCompare(a.name)
    }
  });
  afficherPlants(selectedAlphab)
}

alphaTrInput.addEventListener("change" , () =>{
trier();
});

trierPrixInput.addEventListener("change", () => {
  trier();
});


trierStockInput.addEventListener("change", () => {
  trier();
});


///////////////////////////stats kpis////////////////////////////


// function kpisValues(){
// const total = plantes.reduce((somme , plant) => somme + plant.price , 0)
// totalValue.textContent = total + " MAD"
// }
// kpisValues();