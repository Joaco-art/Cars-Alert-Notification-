import { carsCollection } from "./db.js";

const PAGE_SIZE = 3;

const brands = new Set([
  "toyota",
  "volkswagen",
  "ford",
  "chevrolet",
  "honda",
  "nissan",
  "hyundai",
  "kia",
  "bmw",
  "mercedes",
  "mercedes-benz",
  "audi",
  "tesla",
  "subaru",
  "mazda",
]);

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getSearch(req, res) {
  const rawQuery = req.query.q;
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
  let filter = {};
  let detectedType = null; // 'year' | 'brand' | 'model'

  if (query) {
    const lowerQuery = query.toLowerCase();
    const isFourDigitYear = /^\d{4}$/.test(query);

    if (isFourDigitYear) {
      detectedType = "year";
      filter = { year: Number(query) };
    } else if (brands.has(lowerQuery)) {
      detectedType = "brand";
      filter = { brand: new RegExp(`^${escapeRegex(query)}$`, "i") };
    } else {
      detectedType = "model";
      const safeRegex = new RegExp(escapeRegex(query), "i");
      filter = {
        $or: [{ model: safeRegex }, { brand: safeRegex }],
      };
    }
  }

  const requestedPage = Math.max(1, parseInt(req.query.page, 10) || 1);
  const totalCars = await carsCollection.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(totalCars / PAGE_SIZE));
  const currentPage = totalCars === 0 ? 1 : Math.min(requestedPage, totalPages);

  // Si es petición AJAX, consulta solo los 3 coches de la página y responde JSON
  if (req.headers.accept?.includes("application/json")) {
    const cars = await carsCollection
      .find(filter)
      .skip((currentPage - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .toArray();

    return res.json({
      cars,
      searchQuery: query,
      detectedType,
      currentPage,
      totalPages,
      totalCars,
    });
  }

  // Carga inicial HTML de la vista search
  let noResultsMessage = null;
  if (totalCars === 0) {
    noResultsMessage = query
      ? `No se encontraron vehículos que coincidan con "${query}".`
      : "No hay vehículos disponibles en este momento.";
  }

  res.render("search", {
    searchQuery: query,
    detectedType,
    noResultsMessage,
    pagination: {
      currentPage,
      totalPages,
      totalCars,
    },
  });
}