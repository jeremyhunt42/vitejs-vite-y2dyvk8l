# 400CRM Integration Guide

This guide will help you integrate the 400CRM frontend with your SQL database using the provided API server.

## Overview

The 400CRM application now includes:
- **Frontend**: React/TypeScript application (existing)
- **Backend**: Node.js/Express API server with SQL database integration
- **Database**: MySQL or PostgreSQL schema with all necessary tables

## Step 1: Database Setup

### Option A: MySQL
```sql
-- Create database
CREATE DATABASE crm_400;

-- Import schema
mysql -u your_username -p crm_400 < server/src/migrations/schema.sql
```

### Option B: PostgreSQL
```sql
-- Create database
CREATE DATABASE crm_400;

-- Import schema (convert MySQL syntax to PostgreSQL first)
psql -U your_username -d crm_400 -f server/src/migrations/schema.sql
```

## Step 2: Backend Configuration

1. **Install backend dependencies**:
   ```bash
   cd server
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your database credentials:
   ```env
   DB_TYPE=mysql
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=crm_400
   DB_USER=your_username
   DB_PASSWORD=your_password
   JWT_SECRET=your-super-secret-key
   ```

3. **Start the API server**:
   ```bash
   npm run dev
   ```

## Step 3: Frontend Integration

### Update API Configuration

Create a new API service file:

```typescript
// src/lib/api.ts
const API_BASE_URL = 'http://localhost:3001/api';

class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = localStorage.getItem('auth_token');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    
    return response.json();
  }

  // Contacts
  async getContacts(params?: any) {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return this.request(`/contacts${query}`);
  }

  async createContact(contact: any) {
    return this.request('/contacts', {
      method: 'POST',
      body: JSON.stringify(contact),
    });
  }

  // Organizations
  async getOrganizations(params?: any) {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return this.request(`/organizations${query}`);
  }

  // Funds
  async getFunds(params?: any) {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return this.request(`/funds${query}`);
  }

  // Pipeline
  async getPipeline(params?: any) {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return this.request(`/pipeline${query}`);
  }

  async createOpportunity(opportunity: any) {
    return this.request('/pipeline', {
      method: 'POST',
      body: JSON.stringify(opportunity),
    });
  }

  // Investments
  async getInvestments(params?: any) {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return this.request(`/investments${query}`);
  }

  // Activities
  async getActivities(params?: any) {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return this.request(`/activities${query}`);
  }

  // Analytics
  async getDashboardAnalytics() {
    return this.request('/analytics/dashboard');
  }
}

export const apiService = new ApiService();
```

### Replace Mock Data

Update your components to use the API service instead of mock data:

```typescript
// Example: Update ContactList component
import { useState, useEffect } from 'react';
import { apiService } from '../../lib/api';

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const data = await apiService.getContacts();
        setContacts(data);
      } catch (error) {
        console.error('Error fetching contacts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  // Rest of component...
}
```

## Step 4: Authentication Setup

Add authentication to your frontend:

```typescript
// src/contexts/AuthContext.tsx
import { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../lib/api';

interface AuthContextType {
  user: any;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async (email: string, password: string) => {
    const response = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    localStorage.setItem('auth_token', data.token);
    setUser(data.user);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

## Step 5: Data Migration

If you have existing data, create migration scripts:

```javascript
// scripts/migrate-data.js
const mysql = require('mysql2/promise');
const fs = require('fs');

async function migrateData() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'your_username',
    password: 'your_password',
    database: 'crm_400'
  });

  // Read your existing data (CSV, JSON, etc.)
  const existingData = JSON.parse(fs.readFileSync('existing-data.json', 'utf8'));

  // Migrate contacts
  for (const contact of existingData.contacts) {
    await connection.execute(
      'INSERT INTO contacts (first_name, last_name, email, company, position, type) VALUES (?, ?, ?, ?, ?, ?)',
      [contact.firstName, contact.lastName, contact.email, contact.company, contact.position, contact.type]
    );
  }

  console.log('Data migration completed');
  await connection.end();
}

migrateData().catch(console.error);
```

## Step 6: Production Deployment

### Backend Deployment
1. Choose a hosting provider (AWS, DigitalOcean, Heroku, etc.)
2. Set up your production database
3. Configure environment variables
4. Deploy the API server

### Frontend Updates
Update your API base URL for production:

```typescript
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-api-domain.com/api'
  : 'http://localhost:3001/api';
```

## Step 7: Testing

Test the integration:

1. **Start both servers**:
   ```bash
   # Terminal 1: Backend
   cd server && npm run dev
   
   # Terminal 2: Frontend
   npm run dev
   ```

2. **Test API endpoints** using tools like Postman or curl
3. **Verify data flow** between frontend and backend
4. **Test authentication** and protected routes

## Common Issues & Solutions

### CORS Issues
Make sure your backend CORS configuration matches your frontend URL:
```javascript
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true
}));
```

### Database Connection Issues
- Verify database credentials
- Check if database server is running
- Ensure database exists and schema is imported

### Authentication Issues
- Verify JWT secret is set
- Check token storage and retrieval
- Ensure protected routes are properly configured

## Next Steps

1. **Customize the schema** to match your specific data requirements
2. **Add additional endpoints** for custom functionality
3. **Implement data validation** and business logic
4. **Set up monitoring** and logging for production
5. **Add automated testing** for both frontend and backend

## Support

For additional help:
1. Check the API documentation in `server/README.md`
2. Review the database schema in `server/src/migrations/schema.sql`
3. Test endpoints using the provided examples
4. Refer to the authentication setup guide

Your 400CRM application is now ready for integration with your SQL database!