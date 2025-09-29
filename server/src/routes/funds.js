const express = require('express');
const { query } = require('../config/database');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all funds
router.get('/', async (req, res) => {
  try {
    const { status, strategy, vintage, limit = 50, offset = 0 } = req.query;
    
    let sql = 'SELECT * FROM funds WHERE 1=1';
    const params = [];
    
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    
    if (strategy) {
      sql += ' AND strategy LIKE ?';
      params.push(`%${strategy}%`);
    }
    
    if (vintage) {
      sql += ' AND vintage = ?';
      params.push(vintage);
    }
    
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    const funds = await query(sql, params);
    
    // Get investor count for each fund
    for (let fund of funds) {
      const investorCount = await query(
        'SELECT COUNT(*) as count FROM investments WHERE fund_id = ?',
        [fund.id]
      );
      fund.investor_count = investorCount[0].count;
    }
    
    res.json(funds);
  } catch (error) {
    console.error('Error fetching funds:', error);
    res.status(500).json({ error: 'Failed to fetch funds' });
  }
});

// Get single fund with detailed information
router.get('/:id', async (req, res) => {
  try {
    const fundSql = 'SELECT * FROM funds WHERE id = ?';
    const funds = await query(fundSql, [req.params.id]);
    
    if (funds.length === 0) {
      return res.status(404).json({ error: 'Fund not found' });
    }
    
    const fund = funds[0];
    
    // Get investors for this fund
    const investorsSql = `
      SELECT 
        i.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name
      FROM investments i
      JOIN contacts c ON i.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      WHERE i.fund_id = ?
      ORDER BY i.commitment_amount DESC
    `;
    
    const investors = await query(investorsSql, [req.params.id]);
    
    // Calculate fund metrics
    const metrics = await query(`
      SELECT 
        COUNT(*) as investor_count,
        SUM(commitment_amount) as total_commitments,
        SUM(called_amount) as total_called,
        SUM(distributed_amount) as total_distributed,
        SUM(nav_amount) as total_nav,
        AVG(net_irr) as avg_net_irr,
        AVG(net_multiple) as avg_net_multiple
      FROM investments 
      WHERE fund_id = ?
    `, [req.params.id]);
    
    fund.investors = investors;
    fund.metrics = metrics[0];
    
    res.json(fund);
  } catch (error) {
    console.error('Error fetching fund:', error);
    res.status(500).json({ error: 'Failed to fetch fund' });
  }
});

// Create new fund
router.post('/', [
  body('name').notEmpty().trim().escape(),
  body('strategy').notEmpty().trim().escape(),
  body('vintage').isInt({ min: 2000, max: 2030 }),
  body('target_size').isInt({ min: 0 }),
  body('minimum_investment').isInt({ min: 0 }),
  body('management_fee').isFloat({ min: 0, max: 10 }),
  body('carried_interest').isFloat({ min: 0, max: 50 }),
  body('status').optional().isIn(['fundraising', 'investing', 'harvesting', 'closed']),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      strategy,
      aum = 0,
      vintage,
      status = 'fundraising',
      target_size,
      minimum_investment,
      management_fee,
      carried_interest,
      description,
      first_close,
      final_close
    } = req.body;

    const sql = `
      INSERT INTO funds (
        name, strategy, aum, vintage, status, target_size, 
        minimum_investment, management_fee, carried_interest, 
        description, first_close, final_close
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      name, strategy, aum, vintage, status, target_size,
      minimum_investment, management_fee, carried_interest,
      description || null, first_close || null, final_close || null
    ];

    const result = await query(sql, params);
    
    // Fetch the created fund
    const newFund = await query('SELECT * FROM funds WHERE id = ?', [result.insertId]);
    
    res.status(201).json(newFund[0]);
  } catch (error) {
    console.error('Error creating fund:', error);
    res.status(500).json({ error: 'Failed to create fund' });
  }
});

// Update fund
router.put('/:id', [
  body('name').optional().notEmpty().trim().escape(),
  body('strategy').optional().notEmpty().trim().escape(),
  body('vintage').optional().isInt({ min: 2000, max: 2030 }),
  body('target_size').optional().isInt({ min: 0 }),
  body('minimum_investment').optional().isInt({ min: 0 }),
  body('management_fee').optional().isFloat({ min: 0, max: 10 }),
  body('carried_interest').optional().isFloat({ min: 0, max: 50 }),
  body('status').optional().isIn(['fundraising', 'investing', 'harvesting', 'closed']),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const fundId = req.params.id;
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
    params.push(fundId);
    
    const sql = `UPDATE funds SET ${updateFields.join(', ')} WHERE id = ?`;
    await query(sql, params);
    
    // Fetch updated fund
    const updatedFund = await query('SELECT * FROM funds WHERE id = ?', [fundId]);
    
    if (updatedFund.length === 0) {
      return res.status(404).json({ error: 'Fund not found' });
    }
    
    res.json(updatedFund[0]);
  } catch (error) {
    console.error('Error updating fund:', error);
    res.status(500).json({ error: 'Failed to update fund' });
  }
});

// Delete fund
router.delete('/:id', async (req, res) => {
  try {
    const result = await query('DELETE FROM funds WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Fund not found' });
    }
    
    res.json({ message: 'Fund deleted successfully' });
  } catch (error) {
    console.error('Error deleting fund:', error);
    res.status(500).json({ error: 'Failed to delete fund' });
  }
});

module.exports = router;