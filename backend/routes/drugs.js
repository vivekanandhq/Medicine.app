const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM drug ORDER BY drug_id');
    res.json(rows);
  } catch (err) { next(err); }
});

// GET one
router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM drug WHERE drug_id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// POST create
router.post('/', async (req, res, next) => {
  try {
    const { chemical_name, iupac_name, drug_class, schedule_class, is_controlled, mechanism } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO drug (chemical_name, iupac_name, drug_class, schedule_class, is_controlled, mechanism)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [chemical_name, iupac_name, drug_class, schedule_class, is_controlled ?? false, mechanism]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

// PUT update
router.put('/:id', async (req, res, next) => {
  try {
    const { chemical_name, iupac_name, drug_class, schedule_class, is_controlled, mechanism } = req.body;
    const { rows } = await pool.query(
      `UPDATE drug SET chemical_name=$1, iupac_name=$2, drug_class=$3, schedule_class=$4,
       is_controlled=$5, mechanism=$6 WHERE drug_id=$7 RETURNING *`,
      [chemical_name, iupac_name, drug_class, schedule_class, is_controlled ?? false, mechanism, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// DELETE
router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM drug WHERE drug_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
