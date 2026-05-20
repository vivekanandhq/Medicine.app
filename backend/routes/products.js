const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT p.*, f.generic_name, m.name as manufacturer_name
       FROM product p
       JOIN medicine_formula f ON p.formula_id = f.formula_id
       JOIN manufacturer m ON p.manufacturer_id = m.manufacturer_id
       ORDER BY p.product_id`
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM product WHERE product_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { formula_id, manufacturer_id, brand_name, is_generic, mrp, approval_date } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO product (formula_id, manufacturer_id, brand_name, is_generic, mrp, approval_date)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [formula_id, manufacturer_id, brand_name, is_generic ?? false, mrp, approval_date || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { formula_id, manufacturer_id, brand_name, is_generic, mrp, approval_date } = req.body;
    const { rows } = await pool.query(
      `UPDATE product SET formula_id=$1, manufacturer_id=$2, brand_name=$3, is_generic=$4,
       mrp=$5, approval_date=$6 WHERE product_id=$7 RETURNING *`,
      [formula_id, manufacturer_id, brand_name, is_generic ?? false, mrp, approval_date || null, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM product WHERE product_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
