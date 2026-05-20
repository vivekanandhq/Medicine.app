const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT s.*, p.brand_name, l.name as location_name
       FROM stock s
       JOIN product p ON s.product_id = p.product_id
       JOIN location l ON s.location_id = l.location_id
       ORDER BY s.stock_id`
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM stock WHERE stock_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { product_id, location_id, quantity_available, reorder_threshold } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO stock (product_id, location_id, quantity_available, reorder_threshold)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [product_id, location_id, quantity_available ?? 0, reorder_threshold ?? 10]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { product_id, location_id, quantity_available, reorder_threshold } = req.body;
    const { rows } = await pool.query(
      `UPDATE stock SET product_id=$1, location_id=$2, quantity_available=$3,
       reorder_threshold=$4, last_updated=NOW() WHERE stock_id=$5 RETURNING *`,
      [product_id, location_id, quantity_available, reorder_threshold, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM stock WHERE stock_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
