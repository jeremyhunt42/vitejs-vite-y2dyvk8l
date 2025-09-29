const express = require('express');
const { query } = require('../config/database');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all activities
router.get('/', async (req, res) => {
  try {
    const { contact_id, type, date_from, date_to, limit = 50, offset = 0 } = req.query;
    
    let sql = `
      SELECT 
        a.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name
      FROM activities a
      JOIN contacts c ON a.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      WHERE 1=1
    `;
    const params = [];
    
    if (contact_id) {
      sql += ' AND a.contact_id = ?';
      params.push(contact_id);
    }
    
    if (type) {
      sql += ' AND a.type = ?';
      params.push(type);
    }
    
    if (date_from) {
      sql += ' AND a.date >= ?';
      params.push(date_from);
    }
    
    if (date_to) {
      sql += ' AND a.date <= ?';
      params.push(date_to);
    }
    
    sql += ' ORDER BY a.date DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    const activities = await query(sql, params);
    res.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

// Get single activity
router.get('/:id', async (req, res) => {
  try {
    const sql = `
      SELECT 
        a.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name
      FROM activities a
      JOIN contacts c ON a.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      WHERE a.id = ?
    `;
    const activities = await query(sql, [req.params.id]);
    
    if (activities.length === 0) {
      return res.status(404).json({ error: 'Activity not found' });
    }
    
    res.json(activities[0]);
  } catch (error) {
    console.error('Error fetching activity:', error);
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
});

// Create new activity
router.post('/', [
  body('contact_id').isInt(),
  body('type').isIn(['call', 'email', 'meeting', 'note', 'document']),
  body('subject').notEmpty().trim().escape(),
  body('date').isISO8601(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      contact_id,
      type,
      subject,
      description,
      date,
      outcome,
      follow_up_date
    } = req.body;

    // Verify contact exists
    const contact = await query('SELECT id FROM contacts WHERE id = ?', [contact_id]);
    if (contact.length === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    const sql = `
      INSERT INTO activities (
        contact_id, type, subject, description, date, outcome, follow_up_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      contact_id, type, subject, description || null, date, 
      outcome || null, follow_up_date || null
    ];

    const result = await query(sql, params);
    
    // Fetch the created activity
    const newActivity = await query(`
      SELECT 
        a.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name
      FROM activities a
      JOIN contacts c ON a.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      WHERE a.id = ?
    `, [result.insertId]);
    
    res.status(201).json(newActivity[0]);
  } catch (error) {
    console.error('Error creating activity:', error);
    res.status(500).json({ error: 'Failed to create activity' });
  }
});

// Update activity
router.put('/:id', [
  body('type').optional().isIn(['call', 'email', 'meeting', 'note', 'document']),
  body('subject').optional().notEmpty().trim().escape(),
  body('date').optional().isISO8601(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const activityId = req.params.id;
    const updates = req.body;
    
    // Build dynamic update query
    const updateFields = [];
    const params = [];
    
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        updateFields.push(`${key} = ?`);
        params.push(updates[key]);
      }
    });
    
    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }
    
    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(activityId);
    
    const sql = `UPDATE activities SET ${updateFields.join(', ')} WHERE id = ?`;
    await query(sql, params);
    
    // Fetch updated activity
    const updatedActivity = await query(`
      SELECT 
        a.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name
      FROM activities a
      JOIN contacts c ON a.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      WHERE a.id = ?
    `, [activityId]);
    
    if (updatedActivity.length === 0) {
      return res.status(404).json({ error: 'Activity not found' });
    }
    
    res.json(updatedActivity[0]);
  } catch (error) {
    console.error('Error updating activity:', error);
    res.status(500).json({ error: 'Failed to update activity' });
  }
});

// Delete activity
router.delete('/:id', async (req, res) => {
  try {
    const result = await query('DELETE FROM activities WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Activity not found' });
    }
    
    res.json({ message: 'Activity deleted successfully' });
  } catch (error) {
    console.error('Error deleting activity:', error);
    res.status(500).json({ error: 'Failed to delete activity' });
  }
});

module.exports = router;