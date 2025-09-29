const express = require('express');
const { query } = require('../config/database');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Get all investments
router.get('/', async (req, res) => {
  try {
    const { fund_id, contact_id, status, limit = 100, offset = 0 } = req.query;
    
    let sql = `
      SELECT 
        i.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name,
        f.strategy as fund_strategy
      FROM investments i
      JOIN contacts c ON i.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      JOIN funds f ON i.fund_id = f.id
      WHERE 1=1
    `;
    const params = [];
    
    if (fund_id) {
      sql += ' AND i.fund_id = ?';
      params.push(fund_id);
    }
    
    if (contact_id) {
      sql += ' AND i.contact_id = ?';
      params.push(contact_id);
    }
    
    if (status) {
      sql += ' AND i.status = ?';
      params.push(status);
    }
    
    sql += ' ORDER BY i.commitment_amount DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));
    
    const investments = await query(sql, params);
    res.json(investments);
  } catch (error) {
    console.error('Error fetching investments:', error);
    res.status(500).json({ error: 'Failed to fetch investments' });
  }
});

// Get investment summary
router.get('/summary', async (req, res) => {
  try {
    const sql = `
      SELECT 
        COUNT(*) as total_investments,
        SUM(commitment_amount) as total_commitments,
        SUM(called_amount) as total_called,
        SUM(distributed_amount) as total_distributed,
        SUM(nav_amount) as total_nav,
        AVG(net_irr) as avg_net_irr,
        AVG(net_multiple) as avg_net_multiple
      FROM investments
      WHERE status = 'active'
    `;
    
    const summary = await query(sql);
    res.json(summary[0]);
  } catch (error) {
    console.error('Error fetching investment summary:', error);
    res.status(500).json({ error: 'Failed to fetch investment summary' });
  }
});

// Get single investment with transactions
router.get('/:id', async (req, res) => {
  try {
    const investmentSql = `
      SELECT 
        i.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name,
        f.strategy as fund_strategy
      FROM investments i
      JOIN contacts c ON i.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      JOIN funds f ON i.fund_id = f.id
      WHERE i.id = ?
    `;
    
    const investments = await query(investmentSql, [req.params.id]);
    
    if (investments.length === 0) {
      return res.status(404).json({ error: 'Investment not found' });
    }
    
    const investment = investments[0];
    
    // Get transactions for this investment
    const transactionsSql = `
      SELECT * FROM investment_transactions 
      WHERE investment_id = ? 
      ORDER BY transaction_date DESC
    `;
    
    const transactions = await query(transactionsSql, [req.params.id]);
    investment.transactions = transactions;
    
    res.json(investment);
  } catch (error) {
    console.error('Error fetching investment:', error);
    res.status(500).json({ error: 'Failed to fetch investment' });
  }
});

// Create new investment
router.post('/', [
  body('contact_id').isInt(),
  body('fund_id').isInt(),
  body('commitment_amount').isInt({ min: 0 }),
  body('management_fee').isFloat({ min: 0, max: 10 }),
  body('carried_interest').isFloat({ min: 0, max: 50 }),
  body('investment_date').isISO8601(),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      contact_id,
      fund_id,
      commitment_amount,
      called_amount = 0,
      distributed_amount = 0,
      nav_amount = 0,
      net_irr,
      net_multiple,
      management_fee,
      carried_interest,
      is_anchor_investor = false,
      investment_date,
      status = 'active'
    } = req.body;

    const sql = `
      INSERT INTO investments (
        contact_id, fund_id, commitment_amount, called_amount, distributed_amount,
        nav_amount, net_irr, net_multiple, management_fee, carried_interest,
        is_anchor_investor, investment_date, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [
      contact_id, fund_id, commitment_amount, called_amount, distributed_amount,
      nav_amount, net_irr || null, net_multiple || null, management_fee, carried_interest,
      is_anchor_investor, investment_date, status
    ];

    const result = await query(sql, params);
    
    // Fetch the created investment
    const newInvestment = await query(`
      SELECT 
        i.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name,
        f.strategy as fund_strategy
      FROM investments i
      JOIN contacts c ON i.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      JOIN funds f ON i.fund_id = f.id
      WHERE i.id = ?
    `, [result.insertId]);
    
    res.status(201).json(newInvestment[0]);
  } catch (error) {
    console.error('Error creating investment:', error);
    res.status(500).json({ error: 'Failed to create investment' });
  }
});

// Add transaction to investment
router.post('/:id/transactions', [
  body('transaction_date').isISO8601(),
  body('transaction_type').isIn(['subscription', 'redemption', 'distribution', 'performance']),
  body('amount').isInt(),
  body('nav').isFloat({ min: 0 }),
  body('shares').isInt(),
  body('balance').isInt({ min: 0 }),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const investmentId = req.params.id;
    const {
      transaction_date,
      transaction_type,
      amount,
      nav,
      shares,
      balance,
      notes
    } = req.body;

    // Verify investment exists
    const investment = await query('SELECT id FROM investments WHERE id = ?', [investmentId]);
    if (investment.length === 0) {
      return res.status(404).json({ error: 'Investment not found' });
    }

    const sql = `
      INSERT INTO investment_transactions (
        investment_id, transaction_date, transaction_type, amount, nav, shares, balance, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const params = [investmentId, transaction_date, transaction_type, amount, nav, shares, balance, notes || null];
    const result = await query(sql, params);
    
    // Fetch the created transaction
    const newTransaction = await query('SELECT * FROM investment_transactions WHERE id = ?', [result.insertId]);
    
    res.status(201).json(newTransaction[0]);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

// Update investment
router.put('/:id', [
  body('commitment_amount').optional().isInt({ min: 0 }),
  body('called_amount').optional().isInt({ min: 0 }),
  body('distributed_amount').optional().isInt({ min: 0 }),
  body('nav_amount').optional().isInt({ min: 0 }),
  body('net_irr').optional().isFloat(),
  body('net_multiple').optional().isFloat({ min: 0 }),
  body('management_fee').optional().isFloat({ min: 0, max: 10 }),
  body('carried_interest').optional().isFloat({ min: 0, max: 50 }),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const investmentId = req.params.id;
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
    params.push(investmentId);
    
    const sql = `UPDATE investments SET ${updateFields.join(', ')} WHERE id = ?`;
    await query(sql, params);
    
    // Fetch updated investment
    const updatedInvestment = await query(`
      SELECT 
        i.*,
        c.first_name,
        c.last_name,
        c.email,
        o.name as organization_name,
        f.name as fund_name,
        f.strategy as fund_strategy
      FROM investments i
      JOIN contacts c ON i.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      JOIN funds f ON i.fund_id = f.id
      WHERE i.id = ?
    `, [investmentId]);
    
    if (updatedInvestment.length === 0) {
      return res.status(404).json({ error: 'Investment not found' });
    }
    
    res.json(updatedInvestment[0]);
  } catch (error) {
    console.error('Error updating investment:', error);
    res.status(500).json({ error: 'Failed to update investment' });
  }
});

// Delete investment
router.delete('/:id', async (req, res) => {
  try {
    const result = await query('DELETE FROM investments WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Investment not found' });
    }
    
    res.json({ message: 'Investment deleted successfully' });
  } catch (error) {
    console.error('Error deleting investment:', error);
    res.status(500).json({ error: 'Failed to delete investment' });
  }
});

module.exports = router;