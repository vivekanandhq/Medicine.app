const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM patient ORDER BY patient_id');
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM patient WHERE patient_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { full_name, dob, blood_group, allergies, phone } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO patient (full_name, dob, blood_group, allergies, phone)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [full_name, dob, blood_group, allergies, phone]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { full_name, dob, blood_group, allergies, phone } = req.body;
    const { rows } = await pool.query(
      `UPDATE patient SET full_name=$1, dob=$2, blood_group=$3, allergies=$4, phone=$5
       WHERE patient_id=$6 RETURNING *`,
      [full_name, dob, blood_group, allergies, phone, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM patient WHERE patient_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
