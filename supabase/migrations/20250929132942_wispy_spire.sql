-- 400CRM Database Schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'manager', 'analyst') DEFAULT 'analyst',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Organizations table
CREATE TABLE IF NOT EXISTS organizations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    type ENUM('pension', 'endowment', 'family_office', 'insurance', 'consultant', 'ocio') NOT NULL,
    aum BIGINT DEFAULT 0,
    headquarters VARCHAR(255),
    website VARCHAR(255),
    description TEXT,
    status ENUM('active', 'inactive', 'prospect') DEFAULT 'prospect',
    is_consultant BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contacts table
CREATE TABLE IF NOT EXISTS contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    organization_id INT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    position VARCHAR(255),
    type ENUM('investor', 'prospect', 'consultant', 'service_provider') DEFAULT 'prospect',
    status ENUM('active', 'inactive', 'prospect') DEFAULT 'prospect',
    aum BIGINT,
    investment_preferences JSON,
    last_contact DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE SET NULL
);

-- Funds table
CREATE TABLE IF NOT EXISTS funds (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    strategy VARCHAR(255) NOT NULL,
    aum BIGINT DEFAULT 0,
    vintage YEAR NOT NULL,
    status ENUM('fundraising', 'investing', 'harvesting', 'closed') DEFAULT 'fundraising',
    target_size BIGINT NOT NULL,
    minimum_investment BIGINT NOT NULL,
    management_fee DECIMAL(5,2) NOT NULL,
    carried_interest DECIMAL(5,2) NOT NULL,
    description TEXT,
    first_close DATE,
    final_close DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Investments table
CREATE TABLE IF NOT EXISTS investments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    contact_id INT NOT NULL,
    fund_id INT NOT NULL,
    commitment_amount BIGINT NOT NULL,
    called_amount BIGINT DEFAULT 0,
    distributed_amount BIGINT DEFAULT 0,
    nav_amount BIGINT DEFAULT 0,
    net_irr DECIMAL(5,2),
    net_multiple DECIMAL(5,2),
    management_fee DECIMAL(5,2),
    carried_interest DECIMAL(5,2),
    is_anchor_investor BOOLEAN DEFAULT FALSE,
    investment_date DATE NOT NULL,
    last_distribution_date DATE,
    status ENUM('active', 'inactive', 'exited') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE,
    FOREIGN KEY (fund_id) REFERENCES funds(id) ON DELETE CASCADE
);

-- Pipeline/Opportunities table
CREATE TABLE IF NOT EXISTS pipeline (
    id INT PRIMARY KEY AUTO_INCREMENT,
    contact_id INT,
    fund_id INT,
    product VARCHAR(255) NOT NULL,
    opp_name VARCHAR(255) NOT NULL,
    investor VARCHAR(255) NOT NULL,
    representative VARCHAR(100) NOT NULL,
    stage ENUM('committed', 'finish_line', 'ongoing_diligence', 'office_visit', 'open_dialogue_active', 'open_dialogue', 'initial_meeting', 'prospecting', 'pass') DEFAULT 'prospecting',
    expected_amount BIGINT,
    probability INT DEFAULT 0,
    weighted_est BIGINT DEFAULT 0,
    primary_contact VARCHAR(255),
    next_steps TEXT,
    primary_location_country VARCHAR(100) DEFAULT 'USA',
    investor_type VARCHAR(100),
    primary_location_state VARCHAR(10),
    expected_close_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE SET NULL,
    FOREIGN KEY (fund_id) REFERENCES funds(id) ON DELETE SET NULL
);

-- Activities table
CREATE TABLE IF NOT EXISTS activities (
    id INT PRIMARY KEY AUTO_INCREMENT,
    contact_id INT NOT NULL,
    type ENUM('call', 'email', 'meeting', 'note', 'document') NOT NULL,
    subject VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    outcome TEXT,
    follow_up_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE
);

-- Investment transactions table (for detailed hedge fund transactions)
CREATE TABLE IF NOT EXISTS investment_transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    investment_id INT NOT NULL,
    transaction_date DATE NOT NULL,
    transaction_type ENUM('subscription', 'redemption', 'distribution', 'performance') NOT NULL,
    amount BIGINT NOT NULL,
    nav DECIMAL(10,6) NOT NULL,
    shares BIGINT NOT NULL,
    balance BIGINT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (investment_id) REFERENCES investments(id) ON DELETE CASCADE
);

-- Indexes for better performance
CREATE INDEX idx_contacts_organization ON contacts(organization_id);
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_investments_contact ON investments(contact_id);
CREATE INDEX idx_investments_fund ON investments(fund_id);
CREATE INDEX idx_pipeline_contact ON pipeline(contact_id);
CREATE INDEX idx_pipeline_fund ON pipeline(fund_id);
CREATE INDEX idx_pipeline_stage ON pipeline(stage);
CREATE INDEX idx_activities_contact ON activities(contact_id);
CREATE INDEX idx_activities_date ON activities(date);
CREATE INDEX idx_transactions_investment ON investment_transactions(investment_id);