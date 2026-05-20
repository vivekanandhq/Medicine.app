const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM medicine_formula ORDER BY formula_id');
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM medicine_formula WHERE formula_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { generic_name, form, route_of_admin, dose_mg, requires_prescription } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO medicine_formula (generic_name, form, route_of_admin, dose_mg, requires_prescription)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [generic_name, form, route_of_admin, dose_mg, requires_prescription ?? false]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { generic_name, form, route_of_admin, dose_mg, requires_prescription } = req.body;
    const { rows } = await pool.query(
      `UPDATE medicine_formula SET generic_name=$1, form=$2, route_of_admin=$3, dose_mg=$4,
       requires_prescription=$5 WHERE formula_id=$6 RETURNING *`,
      [generic_name, form, route_of_admin, dose_mg, requires_prescription ?? false, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM medicine_formula WHERE formula_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
