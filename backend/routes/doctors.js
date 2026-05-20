const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM doctor ORDER BY doctor_id');
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM doctor WHERE doctor_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { full_name, license_number, specialization, department } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO doctor (full_name, license_number, specialization, department)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [full_name, license_number, specialization, department]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { full_name, license_number, specialization, department } = req.body;
    const { rows } = await pool.query(
      `UPDATE doctor SET full_name=$1, license_number=$2, specialization=$3, department=$4
       WHERE doctor_id=$5 RETURNING *`,
      [full_name, license_number, specialization, department, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM doctor WHERE doctor_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
