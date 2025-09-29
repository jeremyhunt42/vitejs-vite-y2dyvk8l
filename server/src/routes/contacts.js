const express = require('express');
const { query } = require('../config/database');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all contacts
router.get('/', async (req, res) => {
  try {
    const { type, status, search, limit = 50, offset = 0 } = req.query;
    
    let sql = `
      SELECT c.*, o.name as organization_name 
      FROM contacts c 
      LEFT JOIN organizations o ON c.organization_id = o.id 
      WHERE 1=1
    `;
    const params = [];
    
    if (type) {
      sql += ' AND c.type = ?';
      params.push(type);
    }
    
    if (status) {
      sql += ' AND c.status = ?';
      params.push(status);
    }
    
    if (search) {
      sql += ' AND (c.first_name LIKE ? OR c.last_name LIKE ? OR c.email LIKE ? OR o.name LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }
    
    sql += ' ORDER BY c.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    const contacts = await query(sql, params);
    res.json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// Get single contact
router.get('/:id', async (req, res) => {
  try {
    const sql = `
      SELECT c.*, o.name as organization_name 
      FROM contacts c 
      LEFT JOIN organizations o ON c.organization_id = o.id 
      WHERE c.id = ?
    `;
    const contacts = await query(sql, [req.params.id]);
    
    if (contacts.length === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    res.json(contacts[0]);
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({ error: 'Failed to fetch contact' });
  }
});

// Create new contact
router.post('/', [
  body('first_name').notEmpty().trim().escape(),
  body('last_name').notEmpty().trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('phone').optional().trim(),
  body('position').optional().trim().escape(),
  body('type').isIn(['investor', 'prospect', 'consultant', 'service_provider']),
  body('status').optional().isIn(['active', 'inactive', 'prospect']),
  body('organization_id').optional().isInt(),
  body('aum').optional().isInt({ min: 0 }),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      organization_id,
      first_name,
      last_name,
      email,
      phone,
      position,
      type,
      status = 'prospect',
      aum,
      investment_preferences,
      notes
    } = req.body;

    const sql = `
      INSERT INTO contacts (
        organization_id, first_name, last_name, email, phone, position, 
        type, status, aum, investment_preferences, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      organization_id || null,
      first_name,
      last_name,
      email,
      phone || null,
      position || null,
      type,
      status,
      aum || null,
      investment_preferences ? JSON.stringify(investment_preferences) : null,
      notes || null
    ];

    const result = await query(sql, params);
    
    // Fetch the created contact
    const newContact = await query(
      'SELECT c.*, o.name as organization_name FROM contacts c LEFT JOIN organizations o ON c.organization_id = o.id WHERE c.id = ?',
      [result.insertId]
    );
    
    res.status(201).json(newContact[0]);
  } catch (error) {
    console.error('Error creating contact:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: 'Failed to create contact' });
    }
  }
});

// Update contact
router.put('/:id', [
  body('first_name').optional().notEmpty().trim().escape(),
  body('last_name').optional().notEmpty().trim().escape(),
  body('email').optional().isEmail().normalizeEmail(),
  body('phone').optional().trim(),
  body('position').optional().trim().escape(),
  body('type').optional().isIn(['investor', 'prospect', 'consultant', 'service_provider']),
  body('status').optional().isIn(['active', 'inactive', 'prospect']),
  body('organization_id').optional().isInt(),
  body('aum').optional().isInt({ min: 0 }),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const contactId = req.params.id;
    const updates = req.body;
    
    // Build dynamic update query
    const updateFields = [];
    const params = [];
    
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        updateFields.push(`${key} = ?`);
        if (key === 'investment_preferences' && updates[key]) {
          params.push(JSON.stringify(updates[key]));
        } else {
          params.push(updates[key]);
        }
      }
    });
    
    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }
    
    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(contactId);
    
    const sql = `UPDATE contacts SET ${updateFields.join(', ')} WHERE id = ?`;
    await query(sql, params);
    
    // Fetch updated contact
    const updatedContact = await query(
      'SELECT c.*, o.name as organization_name FROM contacts c LEFT JOIN organizations o ON c.organization_id = o.id WHERE c.id = ?',
      [contactId]
    );
    
    if (updatedContact.length === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    res.json(updatedContact[0]);
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

// Delete contact
router.delete('/:id', async (req, res) => {
  try {
    const result = await query('DELETE FROM contacts WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Error deleting contact:', error);
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

module.exports = router;