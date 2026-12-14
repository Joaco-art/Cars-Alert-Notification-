// src/rgpd/render.js
import { ultimaActualizacion, politicaSecciones } from './text.js';

export function renderPoliticaHtml(req, res) {
  res.render('rgpd', {
    ultimaActualizacion,
    secciones: politicaSecciones,
  });
}