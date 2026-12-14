const rgpdContainer = document.getElementById("rgpd");

async function getRGPD() {
  if (!rgpdContainer) return;

  try {
    const response = await fetch("/rgpd");
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const info = await response.json();
    rgpdContainer.innerHTML = info.data;
  } catch (error) {
    console.error("Error cargando RGPD:", error);
    rgpdContainer.innerHTML = "<p>No se pudo cargar la política de privacidad.</p>";
  }
}

getRGPD();