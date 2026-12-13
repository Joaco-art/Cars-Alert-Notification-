const pagination = document.getElementById("pagination");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const grid = document.getElementById("cars-grid");
const searchContainer = document.getElementById("search-results");
const searchQuery = searchContainer?.dataset.query ?? "";
const spinner = document.getElementById("loading-spinner");


let currentPage = 0;
let totalPages = 1;


function setLoading(isLoading) {
    if (!spinner) return;
    spinner.classList.toggle("hidden", !isLoading);
}

function updatePaginationButtons() {
    if (btnPrev) {
        btnPrev.disabled = currentPage <= 1;
    }
    if (btnNext) {
        btnNext.disabled = currentPage >= totalPages;
    }
}

function buildPageUrl(targetPage) {
    const params = new URLSearchParams({ page: String(targetPage) });

    if (searchContainer) {
        if (searchQuery) {
            params.set("q", searchQuery);
        }
        return `/search?${params.toString()}`;
    }

    return `/api/cars?${params.toString()}`;
}

async function fetchPage(targetPage) {
    if (targetPage < 1 || targetPage > totalPages || targetPage === currentPage) {
        updatePaginationButtons();
        return;
    }
    setLoading(true);
    const response = await fetch(buildPageUrl(targetPage), {
        headers: {
            Accept: "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(`Error al obtener la página ${targetPage}: ${response.status}`);
    }

    const info = await response.json();
    currentPage = info.currentPage;
    totalPages = info.totalPages;

    const currentPageLabel = document.getElementById("current-page");
    const totalPagesLabel = document.getElementById("total-pages");
    const totalCarsLabel = document.getElementById("total-cars");

    if (currentPageLabel) currentPageLabel.textContent = info.currentPage;
    if (totalPagesLabel) totalPagesLabel.textContent = info.totalPages;
    if (totalCarsLabel) totalCarsLabel.textContent = `(${info.totalCars} vehicles)`;

    updatePaginationButtons();
    renderCars(info.cars);
    setLoading(false);
}

async function showPrevPage() {
    await fetchPage(currentPage - 1);
}

async function showNextPage() {
    await fetchPage(currentPage + 1);
}

function renderCars(cars) {
    if (!grid) return;

    if (!Array.isArray(cars) || cars.length === 0) {
        grid.innerHTML = `<p class="col-span-full text-center text-slate-500 py-8">No matching vehicles found.</p>`;
        return;
    }

    // return dentro de las llaves + .join("") para convertir el array en un único string HTML
    grid.innerHTML = cars.map((car) => {
        return `
            <article
                class="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between">
                <div>
                    <div class="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        <img src="${car.image}"
                            alt="${car.brand} ${car.model}" loading="lazy"
                            class="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out" />
                        <span
                            class="absolute top-3 right-3 inline-flex items-center rounded-lg bg-slate-900/75 backdrop-blur-xs px-2.5 py-1 text-xs font-semibold text-white">
                            ${car.year}
                        </span>
                    </div>

                    <div class="p-6 pb-0">
                        <div class="mb-2">
                            <span
                                class="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-700 border border-blue-100">
                                ${car.brand}
                            </span>
                        </div>

                        <h3 class="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                            ${car.model}
                        </h3>
                        <div class="mt-2 flex items-baseline gap-1">
                            <p class="text-2xl font-extrabold tracking-tight text-slate-900">${car.price} €</p>
                        </div>

                        <dl class="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                            <div class="rounded-lg bg-slate-50 px-3 py-2">
                                <dt class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Mileage</dt>
                                <dd class="mt-0.5 font-semibold text-slate-800">${car.km} km</dd>
                            </div>
                            <div class="rounded-lg bg-slate-50 px-3 py-2">
                                <dt class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Power</dt>
                                <dd class="mt-0.5 font-semibold text-slate-800">${car.hp} HP</dd>
                            </div>
                            <div class="rounded-lg bg-slate-50 px-3 py-2">
                                <dt class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Fuel</dt>
                                <dd class="mt-0.5 font-semibold text-slate-800">${car.fuel}</dd>
                            </div>
                            <div class="rounded-lg bg-slate-50 px-3 py-2">
                                <dt class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Transmission</dt>
                                <dd class="mt-0.5 font-semibold text-slate-800">${car.gearbox}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
                <div class="p-6 pt-5">
                    <a href="${car.link}" target="_blank" rel="noopener noreferrer"
                        class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600 transition-all duration-200">
                        <span>View listing</span>
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                </div>
            </article>
        `;
    }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
    fetchPage(1);
});