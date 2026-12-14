import express from 'express';
const router = express.Router();
import * as alertCars from './alerts.js';
import * as search from './search.js';
import { carsCollection } from './db.js';
import { renderPoliticaHtml } from "./rgpd/render.js";

const PAGE_SIZE = 3;

router.get('/', (req, res) => {
     res.render('index');
});
router.get('/api/cars', async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page, 10) || 1);
        const totalCars = await carsCollection.countDocuments();
        const totalPages = Math.max(1, Math.ceil(totalCars / PAGE_SIZE));
        const currentPage = Math.min(page, totalPages);

        const cars = await carsCollection
            .find()
            .skip((currentPage - 1) * PAGE_SIZE)
            .limit(PAGE_SIZE)
            .toArray();

        res.json({
            cars,
            currentPage,
            totalPages,
            totalCars,
        });
    } catch (error) {
        console.error('Error en GET /api/cars:', error);
        res.status(500).json({ error: 'Error al obtener los vehículos' });
    }
});

router.post('/carAlert', alertCars.setAlert);
router.get('/search', search.getSearch);

router.get("/rgpd",  renderPoliticaHtml);

export default router;