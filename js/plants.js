const data = {
  plants: [
    {
      id: "plt-001",
      name: "Menthe Verte",
      scientificName: "Mentha spicata",
      category: "Aromatique",
      exposition: "Mi-ombre",
      watering: "Fréquent",
      quantity: 46,
      price: 15,
      image:
        "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "plt-002",
      name: "Basilic Grand Vert",
      scientificName: "Ocimum basilicum",
      category: "Aromatique",
      exposition: "Plein soleil",
      watering: "Fréquent",
      quantity: 23,
      price: 19,
      image:
        "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "plt-003",
      name: "Aloe Vera",
      scientificName: "Aloe barbadensis miller",
      category: "Succulente",
      exposition: "Plein soleil",
      watering: "Faible",
      quantity: 3,
      price: 40,
      image:
        "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "plt-004",
      name: "Monstera Deliciosa",
      scientificName: "Monstera deliciosa",
      category: "Intérieure",
      exposition: "Lumière indirecte",
      watering: "Modéré",
      quantity: 0,
      price: 180,
      image:
        "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "plt-005",
      name: "Lavande",
      scientificName: "Lavandula angustifolia",
      category: "Aromatique",
      exposition: "Plein soleil",
      watering: "Faible",
      quantity: 12,
      price: 45,
      image:
        "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=600&q=80",
    },
  ],
};

const cards = document.getElementById("plantCard");

function afficherPlants() {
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
    cards.appendChild(card);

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
    title.classList.add("text-xl" ,"font-bold" ,"text-gray-800")
    contentParent.appendChild(title);

    const scName = document.createElement("p");
    scName.textContent = plant.scientificName;
    scName.classList.add("text-gray-500 italic text-sm mt-1");
    contentParent.appendChild(scName);

    
  });
}
afficherPlants();
