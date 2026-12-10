const form = document.getElementById("formAction");
const success = document.getElementById("success");

function closeSuccessModal() {
  success.innerHTML = "";
  document.removeEventListener("keydown", handleModalEscape);
}

function handleModalEscape(event) {
  if (event.key === "Escape") {
    closeSuccessModal();
  }
}

async function validateData(event) {
  event.preventDefault();
  const currentForm = event.target || form;
  currentForm.classList.add("validated");

  if (!currentForm.checkValidity()) {
    const firstInvalid = currentForm.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const formData = new FormData(currentForm);

 
    const response = await fetch("/carAlert", {
      method: "POST",
      body: new URLSearchParams(formData),
    });

    const data = await response.json();

    if (response.ok) {
      success.innerHTML = `
                    <div
                        id="successModal"
                        role="dialog"
                        aria-modal="true"
                        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
                    >
                        <div class="result-container relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
                            <div class="flex items-start justify-between gap-4 border-b border-slate-100 bg-emerald-50/60 px-6 sm:px-8 py-6">
                                <div>
                                    <span class="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                                        Alert saved
                                    </span>
                                    <h2 class="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                                        Data has been sent successfully
                                    </h2>
                                    <h3 class="subtitle mt-1 text-sm font-medium text-slate-600">
                                        Information saved:
                                    </h3>
                                </div>

                                <button
                                    type="button"
                                    data-close-modal
                                    aria-label="Close modal"
                                    class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors cursor-pointer"
                                >
                                    ✕
                                </button>
                            </div>

                            <div class="p-6 sm:p-8">
                                <div class="data-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Name</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900 break-words">${data.name ?? ""}</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Email</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900 break-all">${data.email ?? ""}</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Brand</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900 capitalize">${data.brand ?? ""}</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Model</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900">${data.model ?? ""}</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Year</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900">${data.year ?? ""}</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Fuel</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900 capitalize">${data.fuel ?? ""}</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Price</div>
                                        <div class="data-value mt-1 text-base font-bold text-blue-600">${data.price ?? ""}EUR</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Km</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900">${data.km ?? ""} km</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Condition</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900">${data.condition ?? ""}</div>
                                    </div>

                                    <div class="data-item rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                                        <div class="data-label text-xs font-semibold uppercase tracking-wider text-slate-400">Has any accident</div>
                                        <div class="data-value mt-1 text-base font-semibold text-slate-900">${data.hasAccident ?? ""}</div>
                                    </div>
                                </div>

                                <div class="mt-8 pt-6 border-t border-slate-100 flex flex-wrap justify-end gap-3">
                                    <button
                                        type="button"
                                        data-close-modal
                                        class="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-colors cursor-pointer"
                                    >
                                        Close
                                    </button>
                                    <a
                                        href="/"
                                        class="form-submit inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors"
                                    >
                                        Back
                                    </a>
                                </div>
                            </div>
                            <p class="hidden">${data.emailSender}</p>
                        </div>
                    </div>
                `;

      const modal = document.getElementById("successModal");
      if (modal) {
        modal.querySelectorAll("[data-close-modal]").forEach((btn) => {
          btn.addEventListener("click", closeSuccessModal);
        });
        modal.addEventListener("click", (e) => {
          if (e.target === modal) {
            closeSuccessModal();
          }
        });
        document.addEventListener("keydown", handleModalEscape);
      }

      event.target.reset();
      currentForm.classList.remove("validated");
    } else {
      success.innerHTML = `
       <div
  id="successModal"
  role="dialog"
  aria-modal="true"
  aria-labelledby="successModalTitle"
  class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm sm:p-6"
>
  <div
    class="result-container relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
  >
    <!-- Encabezado -->
    <div class="flex items-center justify-between border-b border-slate-100 px-6 py-4">
      <h2 id="successModalTitle" class="text-base font-semibold text-slate-900">
        Error
      </h2>
      <button
        type="button"
        onclick="document.getElementById('successModal').classList.add('hidden')"
        aria-label="Cerrar modal"
        class="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-300"
      >
        <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
          />
        </svg>
      </button>
    </div>

    <!-- Cuerpo con scroll -->
    <div class="flex-1 overflow-y-auto px-6 py-5">
      <p class="text-sm font-medium text-red-600">${data.message}</p>
    </div>

    <!-- Pie -->
    <div class="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-3.5">
      <button
        type="button"
        onclick="document.getElementById('successModal').classList.add('hidden')"
        class="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
      >
        Cerrar
      </button>
    </div>
  </div>
</div>
                        `;
                        
                        
    }
  }
