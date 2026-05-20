const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT pr.*, p.full_name as patient_name, d.full_name as doctor_name
       FROM prescription pr
       JOIN patient p ON pr.patient_id = p.patient_id
       JOIN doctor d ON pr.doctor_id = d.doctor_id
       ORDER BY pr.prescription_id`
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM prescription WHERE prescription_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { patient_id, doctor_id, prescribed_on, notes } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO prescription (patient_id, doctor_id, prescribed_on, notes)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [patient_id, doctor_id, prescribed_on || null, notes]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { patient_id, doctor_id, prescribed_on, notes } = req.body;
    const { rows } = await pool.query(
      `UPDATE prescription SET patient_id=$1, doctor_id=$2, prescribed_on=$3, notes=$4
       WHERE prescription_id=$5 RETURNING *`,
      [patient_id, doctor_id, prescribed_on || null, notes, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM prescription WHERE prescription_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
