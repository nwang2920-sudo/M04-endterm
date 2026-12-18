// lista de productos de la tienda
// el nombre esta en español y en ingles para el cambio de idioma

const productos = [
    { id: 1, nombre: { es: "Leche Limpiadora Nutritiva Avena", en: "Nourishing Oat Cleansing Milk" }, categoria: "limpiador", piel: "normal", precio: 15.90, imagen: "img/limpiador_normal.png" },
    { id: 2, nombre: { es: "Gel Limpiador Purificante Ácido Salicílico", en: "Purifying Salicylic Acid Cleansing Gel" }, categoria: "limpiador", piel: "grasa", precio: 16.50, imagen: "img/limpiador_grasa.png" },
    { id: 3, nombre: { es: "Crema Hidratante Ceramidas + Karité", en: "Ceramides + Shea Moisturising Cream" }, categoria: "hidratante", piel: "normal", precio: 26.90, imagen: "img/hidratante_normal.png" },
    { id: 4, nombre: { es: "Crema Hidratante Matificante Oil-Free", en: "Oil-Free Mattifying Moisturiser" }, categoria: "hidratante", piel: "grasa", precio: 22.50, imagen: "img/hidratante_grasa.png" },
    { id: 5, nombre: { es: "Sérum Hidra-Boost Ácido Hialurónico 2%", en: "Hydra-Boost 2% Hyaluronic Acid Serum" }, categoria: "tratamiento", piel: "seca", precio: 27.50, imagen: "img/tratamiento_seca.png" },
    { id: 6, nombre: { es: "Sérum Seborregulador Niacinamida 10% + Zinc", en: "Niacinamide 10% + Zinc Serum" }, categoria: "tratamiento", piel: "grasa", precio: 21.90, imagen: "img/tratamiento_grasa.png" },
    { id: 7, nombre: { es: "Sérum Iluminador Vitamina C Pura 15%", en: "Pure Vitamin C 15% Serum" }, categoria: "tratamiento", piel: "normal", precio: 32.90, imagen: "img/tratamiento_normal.png" },
    { id: 8, nombre: { es: "Protector Solar Crema Nutritiva SPF 50+", en: "Nourishing Sunscreen Cream SPF 50+" }, categoria: "solar", piel: "normal", precio: 22.90, imagen: "img/solar_normal.png" },
    { id: 9, nombre: { es: "Protector Solar Mineral SPF 50", en: "Mineral Sunscreen SPF 50" }, categoria: "solar", piel: "sensible", precio: 24.50, imagen: "img/solar_sensible.png" },
    { id: 10, nombre: { es: "Protector Solar Fluido Matificante SPF 50+", en: "Mattifying Sunscreen Fluid SPF 50+" }, categoria: "solar", piel: "grasa", precio: 23.90, imagen: "img/solar_grasa.png" },
    { id: 11, nombre: { es: "Contorno de Ojos Reparador Péptidos", en: "Peptides Repairing Eye Cream" }, categoria: "contorno", piel: "seca", precio: 24.90, imagen: "img/contorno_seca.png" }
];

// busca un producto por su id
function buscarProducto(id) {
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id == id) {
            return productos[i];
        }
    }
    return null;
}

// pone el precio con coma, por ejemplo 15,90 €
function precioBonito(precio) {
    return precio.toFixed(2).replace(".", ",") + " €";
}
