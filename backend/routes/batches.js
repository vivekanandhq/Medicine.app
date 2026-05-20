const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT b.*, p.brand_name FROM batch b
       JOIN product p ON b.product_id = p.product_id
       ORDER BY b.batch_id`
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM batch WHERE batch_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { product_id, batch_number, manufacture_date, expiry_date, quantity_produced } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO batch (product_id, batch_number, manufacture_date, expiry_date, quantity_produced)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [product_id, batch_number, manufacture_date, expiry_date, quantity_produced]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { product_id, batch_number, manufacture_date, expiry_date, quantity_produced } = req.body;
    const { rows } = await pool.query(
      `UPDATE batch SET product_id=$1, batch_number=$2, manufacture_date=$3, expiry_date=$4,
       quantity_produced=$5 WHERE batch_id=$6 RETURNING *`,
      [product_id, batch_number, manufacture_date, expiry_date, quantity_produced, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM batch WHERE batch_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
