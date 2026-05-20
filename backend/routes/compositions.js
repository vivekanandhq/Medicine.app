const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT c.*, f.generic_name, d.chemical_name
       FROM medicine_drug_composition c
       JOIN medicine_formula f ON c.formula_id = f.formula_id
       JOIN drug d ON c.drug_id = d.drug_id
       ORDER BY c.composition_id`
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM medicine_drug_composition WHERE composition_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { formula_id, drug_id, quantity_mg, role } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO medicine_drug_composition (formula_id, drug_id, quantity_mg, role)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [formula_id, drug_id, quantity_mg, role || 'primary']
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { formula_id, drug_id, quantity_mg, role } = req.body;
    const { rows } = await pool.query(
      `UPDATE medicine_drug_composition SET formula_id=$1, drug_id=$2, quantity_mg=$3, role=$4
       WHERE composition_id=$5 RETURNING *`,
      [formula_id, drug_id, quantity_mg, role || 'primary', req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM medicine_drug_composition WHERE composition_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
