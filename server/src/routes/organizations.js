const express = require('express');
const { query } = require('../config/database');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all organizations
router.get('/', async (req, res) => {
  try {
    const { type, status, search, limit = 50, offset = 0 } = req.query;
    
    let sql = 'SELECT * FROM organizations WHERE 1=1';
    const params = [];
    
    if (type) {
      sql += ' AND type = ?';
      params.push(type);
    }
    
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    
    if (search) {
      sql += ' AND (name LIKE ? OR headquarters LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }
    
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    const organizations = await query(sql, params);
    
    // Get contact count for each organization
    for (let org of organizations) {
      const contactCount = await query(
        'SELECT COUNT(*) as count FROM contacts WHERE organization_id = ?',
        [org.id]
      );
      org.contact_count = contactCount[0].count;
    }
    
    res.json(organizations);
  } catch (error) {
    console.error('Error fetching organizations:', error);
    res.status(500).json({ error: 'Failed to fetch organizations' });
  }
});

// Get single organization with contacts
router.get('/:id', async (req, res) => {
  try {
    const orgSql = 'SELECT * FROM organizations WHERE id = ?';
    const organizations = await query(orgSql, [req.params.id]);
    
    if (organizations.length === 0) {
      return res.status(404).json({ error: 'Organization not found' });
    }
    
    const organization = organizations[0];
    
    // Get contacts for this organization
    const contactsSql = `
      SELECT id, first_name, last_name, email, phone, position, type, status
      FROM contacts 
      WHERE organization_id = ?
      ORDER BY created_at DESC
    `;
    
    const contacts = await query(contactsSql, [req.params.id]);
    organization.contacts = contacts;
    
    res.json(organization);
  } catch (error) {
    console.error('Error fetching organization:', error);
    res.status(500).json({ error: 'Failed to fetch organization' });
  }
});

// Create new organization
router.post('/', [
  body('name').notEmpty().trim().escape(),
  body('type').isIn(['pension', 'endowment', 'family_office', 'insurance', 'consultant', 'ocio']),
  body('aum').optional().isInt({ min: 0 }),
  body('headquarters').optional().trim().escape(),
  body('website').optional().isURL(),
  body('status').optional().isIn(['active', 'inactive', 'prospect']),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      type,
      aum = 0,
      headquarters,
      website,
      description,
      status = 'prospect',
      is_consultant = false
    } = req.body;

    const sql = `
      INSERT INTO organizations (
        name, type, aum, headquarters, website, description, status, is_consultant
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      name, type, aum, headquarters || null, website || null, 
      description || null, status, is_consultant
    ];

    const result = await query(sql, params);
    
    // Fetch the created organization
    const newOrganization = await query('SELECT * FROM organizations WHERE id = ?', [result.insertId]);
    
    res.status(201).json(newOrganization[0]);
  } catch (error) {
    console.error('Error creating organization:', error);
    res.status(500).json({ error: 'Failed to create organization' });
  }
});

// Update organization
router.put('/:id', [
  body('name').optional().notEmpty().trim().escape(),
  body('type').optional().isIn(['pension', 'endowment', 'family_office', 'insurance', 'consultant', 'ocio']),
  body('aum').optional().isInt({ min: 0 }),
  body('headquarters').optional().trim().escape(),
  body('website').optional().isURL(),
  body('status').optional().isIn(['active', 'inactive', 'prospect']),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const organizationId = req.params.id;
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
    params.push(organizationId);
    
    const sql = `UPDATE organizations SET ${updateFields.join(', ')} WHERE id = ?`;
    await query(sql, params);
    
    // Fetch updated organization
    const updatedOrganization = await query('SELECT * FROM organizations WHERE id = ?', [organizationId]);
    
    if (updatedOrganization.length === 0) {
      return res.status(404).json({ error: 'Organization not found' });
    }
    
    res.json(updatedOrganization[0]);
  } catch (error) {
    console.error('Error updating organization:', error);
    res.status(500).json({ error: 'Failed to update organization' });
  }
});

// Delete organization
router.delete('/:id', async (req, res) => {
  try {
    const result = await query('DELETE FROM organizations WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Organization not found' });
    }
    
    res.json({ message: 'Organization deleted successfully' });
  } catch (error) {
    console.error('Error deleting organization:', error);
    res.status(500).json({ error: 'Failed to delete organization' });
  }
});

module.exports = router;