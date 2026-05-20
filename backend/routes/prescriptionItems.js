const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT pi.*, p.brand_name, pr.prescription_id
       FROM prescription_item pi
       JOIN product p ON pi.product_id = p.product_id
       JOIN prescription pr ON pi.prescription_id = pr.prescription_id
       ORDER BY pi.item_id`
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM prescription_item WHERE item_id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { prescription_id, product_id, quantity, dosage_instruction, duration_days } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO prescription_item (prescription_id, product_id, quantity, dosage_instruction, duration_days)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [prescription_id, product_id, quantity, dosage_instruction, duration_days || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { prescription_id, product_id, quantity, dosage_instruction, duration_days } = req.body;
    const { rows } = await pool.query(
      `UPDATE prescription_item SET prescription_id=$1, product_id=$2, quantity=$3,
       dosage_instruction=$4, duration_days=$5 WHERE item_id=$6 RETURNING *`,
      [prescription_id, product_id, quantity, dosage_instruction, duration_days || null, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM prescription_item WHERE item_id=$1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
});

module.exports = router;
