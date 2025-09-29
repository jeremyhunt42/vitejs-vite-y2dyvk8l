const express = require('express');
const { query } = require('../config/database');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all pipeline opportunities
router.get('/', async (req, res) => {
  try {
    const { stage, representative, product, search, limit = 100, offset = 0 } = req.query;
    
    let sql = `
      SELECT 
        p.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name
      FROM pipeline p
      LEFT JOIN contacts c ON p.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      LEFT JOIN funds f ON p.fund_id = f.id
      WHERE 1=1
    `;
    const params = [];
    
    if (stage) {
      sql += ' AND p.stage = ?';
      params.push(stage);
    }
    
    if (representative) {
      sql += ' AND p.representative = ?';
      params.push(representative);
    }
    
    if (product) {
      sql += ' AND p.product LIKE ?';
      params.push(`%${product}%`);
    }
    
    if (search) {
      sql += ' AND (p.opp_name LIKE ? OR p.investor LIKE ? OR p.primary_contact LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    
    sql += ' ORDER BY p.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    const opportunities = await query(sql, params);
    res.json(opportunities);
  } catch (error) {
    console.error('Error fetching pipeline:', error);
    res.status(500).json({ error: 'Failed to fetch pipeline' });
  }
});

// Get pipeline summary by stage
router.get('/summary', async (req, res) => {
  try {
    const sql = `
      SELECT 
        stage,
        COUNT(*) as count,
        SUM(expected_amount) as total_value,
        SUM(weighted_est) as weighted_value,
        AVG(probability) as avg_probability
      FROM pipeline 
      WHERE stage != 'pass'
      GROUP BY stage
      ORDER BY 
        CASE stage
          WHEN 'committed' THEN 1
          WHEN 'finish_line' THEN 2
          WHEN 'ongoing_diligence' THEN 3
          WHEN 'office_visit' THEN 4
          WHEN 'open_dialogue_active' THEN 5
          WHEN 'open_dialogue' THEN 6
          WHEN 'initial_meeting' THEN 7
          WHEN 'prospecting' THEN 8
          ELSE 9
        END
    `;
    
    const summary = await query(sql);
    res.json(summary);
  } catch (error) {
    console.error('Error fetching pipeline summary:', error);
    res.status(500).json({ error: 'Failed to fetch pipeline summary' });
  }
});

// Get single opportunity
router.get('/:id', async (req, res) => {
  try {
    const sql = `
      SELECT 
        p.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name
      FROM pipeline p
      LEFT JOIN contacts c ON p.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      LEFT JOIN funds f ON p.fund_id = f.id
      WHERE p.id = ?
    `;
    const opportunities = await query(sql, [req.params.id]);
    
    if (opportunities.length === 0) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }
    
    res.json(opportunities[0]);
  } catch (error) {
    console.error('Error fetching opportunity:', error);
    res.status(500).json({ error: 'Failed to fetch opportunity' });
  }
});

// Create new opportunity
router.post('/', [
  body('product').notEmpty().trim().escape(),
  body('opp_name').notEmpty().trim().escape(),
  body('investor').notEmpty().trim().escape(),
  body('representative').notEmpty().trim().escape(),
  body('stage').isIn(['committed', 'finish_line', 'ongoing_diligence', 'office_visit', 'open_dialogue_active', 'open_dialogue', 'initial_meeting', 'prospecting', 'pass']),
  body('expected_amount').optional().isInt({ min: 0 }),
  body('probability').optional().isInt({ min: 0, max: 100 }),
  body('contact_id').optional().isInt(),
  body('fund_id').optional().isInt(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      contact_id,
      fund_id,
      product,
      opp_name,
      investor,
      representative,
      stage,
      expected_amount,
      probability = 0,
      weighted_est,
      primary_contact,
      next_steps,
      primary_location_country = 'USA',
      investor_type,
      primary_location_state,
      expected_close_date,
      notes
    } = req.body;

    // Calculate weighted estimate if not provided
    const calculatedWeightedEst = weighted_est || 
      (expected_amount && probability ? Math.round(expected_amount * (probability / 100)) : 0);

    const sql = `
      INSERT INTO pipeline (
        contact_id, fund_id, product, opp_name, investor, representative,
        stage, expected_amount, probability, weighted_est, primary_contact,
        next_steps, primary_location_country, investor_type, 
        primary_location_state, expected_close_date, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      contact_id || null, fund_id || null, product, opp_name, investor, representative,
      stage, expected_amount || null, probability, calculatedWeightedEst, primary_contact || null,
      next_steps || null, primary_location_country, investor_type || null,
      primary_location_state || null, expected_close_date || null, notes || null
    ];

    const result = await query(sql, params);
    
    // Fetch the created opportunity
    const newOpportunity = await query(`
      SELECT 
        p.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name
      FROM pipeline p
      LEFT JOIN contacts c ON p.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      LEFT JOIN funds f ON p.fund_id = f.id
      WHERE p.id = ?
    `, [result.insertId]);
    
    res.status(201).json(newOpportunity[0]);
  } catch (error) {
    console.error('Error creating opportunity:', error);
    res.status(500).json({ error: 'Failed to create opportunity' });
  }
});

// Update opportunity
router.put('/:id', [
  body('product').optional().notEmpty().trim().escape(),
  body('opp_name').optional().notEmpty().trim().escape(),
  body('investor').optional().notEmpty().trim().escape(),
  body('representative').optional().notEmpty().trim().escape(),
  body('stage').optional().isIn(['committed', 'finish_line', 'ongoing_diligence', 'office_visit', 'open_dialogue_active', 'open_dialogue', 'initial_meeting', 'prospecting', 'pass']),
  body('expected_amount').optional().isInt({ min: 0 }),
  body('probability').optional().isInt({ min: 0, max: 100 }),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const opportunityId = req.params.id;
    const updates = req.body;
    
    // Recalculate weighted estimate if probability or expected_amount changed
    if (updates.probability !== undefined || updates.expected_amount !== undefined) {
      const current = await query('SELECT expected_amount, probability FROM pipeline WHERE id = ?', [opportunityId]);
      if (current.length > 0) {
        const currentData = current[0];
        const newExpectedAmount = updates.expected_amount !== undefined ? updates.expected_amount : currentData.expected_amount;
        const newProbability = updates.probability !== undefined ? updates.probability : currentData.probability;
        
        if (newExpectedAmount && newProbability) {
          updates.weighted_est = Math.round(newExpectedAmount * (newProbability / 100));
        }
      }
    }
    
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
    params.push(opportunityId);
    
    const sql = `UPDATE pipeline SET ${updateFields.join(', ')} WHERE id = ?`;
    await query(sql, params);
    
    // Fetch updated opportunity
    const updatedOpportunity = await query(`
      SELECT 
        p.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name
      FROM pipeline p
      LEFT JOIN contacts c ON p.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      LEFT JOIN funds f ON p.fund_id = f.id
      WHERE p.id = ?
    `, [opportunityId]);
    
    if (updatedOpportunity.length === 0) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }
    
    res.json(updatedOpportunity[0]);
  } catch (error) {
    console.error('Error updating opportunity:', error);
    res.status(500).json({ error: 'Failed to update opportunity' });
  }
});

// Delete opportunity
router.delete('/:id', async (req, res) => {
  try {
    const result = await query('DELETE FROM pipeline WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Opportunity not found' });
    }
    
    res.json({ message: 'Opportunity deleted successfully' });
  } catch (error) {
    console.error('Error deleting opportunity:', error);
    res.status(500).json({ error: 'Failed to delete opportunity' });
  }
});

module.exports = router;