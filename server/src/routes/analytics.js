const express = require('express');
const { query } = require('../config/database');
const router = express.Router();

// Get dashboard analytics
router.get('/dashboard', async (req, res) => {
  try {
    const analytics = {};
    
    // Total contacts by type
    const contactsByType = await query(`
      SELECT type, COUNT(*) as count 
      FROM contacts 
      GROUP BY type
    `);
    analytics.contactsByType = contactsByType;
    
    // Total organizations by type
    const organizationsByType = await query(`
      SELECT type, COUNT(*) as count, SUM(aum) as total_aum
      FROM organizations 
      GROUP BY type
    `);
    analytics.organizationsByType = organizationsByType;
    
    // Pipeline summary
    const pipelineSummary = await query(`
      SELECT 
        stage,
        COUNT(*) as count,
        SUM(expected_amount) as total_value,
        SUM(weighted_est) as weighted_value
      FROM pipeline 
      WHERE stage != 'pass'
      GROUP BY stage
    `);
    analytics.pipelineSummary = pipelineSummary;
    
    // Investment summary
    const investmentSummary = await query(`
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
    `);
    analytics.investmentSummary = investmentSummary[0];
    
    // Fund performance
    const fundPerformance = await query(`
      SELECT 
        f.id,
        f.name,
        f.strategy,
        f.aum,
        f.status,
        COUNT(i.id) as investor_count,
        SUM(i.commitment_amount) as total_commitments,
        AVG(i.net_irr) as avg_net_irr,
        AVG(i.net_multiple) as avg_net_multiple
      FROM funds f
      LEFT JOIN investments i ON f.id = i.fund_id
      GROUP BY f.id, f.name, f.strategy, f.aum, f.status
      ORDER BY f.aum DESC
    `);
    analytics.fundPerformance = fundPerformance;
    
    // Recent activities
    const recentActivities = await query(`
      SELECT 
        a.type,
        a.subject,
        a.date,
        c.first_name,
        c.last_name,
        o.name as organization_name
      FROM activities a
      JOIN contacts c ON a.contact_id = c.id
      LEFT JOIN organizations o ON c.organization_id = o.id
      ORDER BY a.date DESC
      LIMIT 10
    `);
    analytics.recentActivities = recentActivities;
    
    // Representative performance
    const repPerformance = await query(`
      SELECT 
        representative,
        COUNT(*) as opportunities,
        SUM(expected_amount) as total_pipeline,
        SUM(weighted_est) as weighted_pipeline,
        AVG(probability) as avg_probability
      FROM pipeline
      WHERE stage != 'pass'
      GROUP BY representative
      ORDER BY weighted_pipeline DESC
    `);
    analytics.repPerformance = repPerformance;
    
    res.json(analytics);
  } catch (error) {
    console.error('Error fetching dashboard analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Get AUM growth data
router.get('/aum-growth', async (req, res) => {
  try {
    const { period = '12m' } = req.query;
    
    let dateFilter = '';
    switch (period) {
      case '3m':
        dateFilter = 'AND i.investment_date >= DATE_SUB(CURRENT_DATE, INTERVAL 3 MONTH)';
        break;
      case '6m':
        dateFilter = 'AND i.investment_date >= DATE_SUB(CURRENT_DATE, INTERVAL 6 MONTH)';
        break;
      case '24m':
        dateFilter = 'AND i.investment_date >= DATE_SUB(CURRENT_DATE, INTERVAL 24 MONTH)';
        break;
      default:
        dateFilter = 'AND i.investment_date >= DATE_SUB(CURRENT_DATE, INTERVAL 12 MONTH)';
    }
    
    const aumGrowth = await query(`
      SELECT 
        DATE_FORMAT(i.investment_date, '%Y-%m') as month,
        SUM(i.commitment_amount) as commitments,
        SUM(i.nav_amount) as nav
      FROM investments i
      WHERE i.status = 'active' ${dateFilter}
      GROUP BY DATE_FORMAT(i.investment_date, '%Y-%m')
      ORDER BY month
    `);
    
    res.json(aumGrowth);
  } catch (error) {
    console.error('Error fetching AUM growth:', error);
    res.status(500).json({ error: 'Failed to fetch AUM growth data' });
  }
});

// Get geographic distribution
router.get('/geographic', async (req, res) => {
  try {
    const geographic = await query(`
      SELECT 
        p.primary_location_country as country,
        p.primary_location_state as state,
        COUNT(*) as count,
        SUM(p.expected_amount) as total_value
      FROM pipeline p
      WHERE p.stage != 'pass' AND p.primary_location_country IS NOT NULL
      GROUP BY p.primary_location_country, p.primary_location_state
      ORDER BY total_value DESC
    `);
    
    res.json(geographic);
  } catch (error) {
    console.error('Error fetching geographic data:', error);
    res.status(500).json({ error: 'Failed to fetch geographic data' });
  }
});

// Get conversion funnel
router.get('/conversion-funnel', async (req, res) => {
  try {
    const funnel = await query(`
      SELECT 
        stage,
        COUNT(*) as count,
        SUM(expected_amount) as value,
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
        END
    `);
    
    res.json(funnel);
  } catch (error) {
    console.error('Error fetching conversion funnel:', error);
    res.status(500).json({ error: 'Failed to fetch conversion funnel' });
  }
});

module.exports = router;