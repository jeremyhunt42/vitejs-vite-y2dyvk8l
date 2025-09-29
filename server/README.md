# 400CRM API Server

This is the backend API server for the 400CRM application, providing RESTful endpoints for managing contacts, organizations, funds, investments, pipeline opportunities, and activities.

## Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Database Support**: MySQL and PostgreSQL support
- **Security**: Helmet, CORS, rate limiting, input validation
- **RESTful API**: Full CRUD operations for all entities
- **Analytics**: Dashboard analytics and reporting endpoints
- **Transaction Tracking**: Detailed investment transaction history

## Quick Start

1. **Install Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Database Setup**
   ```bash
   # Create your database first, then run:
   mysql -u your_username -p your_database < src/migrations/schema.sql
   # OR for PostgreSQL:
   psql -U your_username -d your_database -f src/migrations/schema.sql
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## Environment Variables

```env
# Database Configuration
DB_TYPE=mysql                    # or 'postgresql'
DB_HOST=localhost
DB_PORT=3306                     # or 5432 for PostgreSQL
DB_NAME=crm_400
DB_USER=your_username
DB_PASSWORD=your_password

# Server Configuration
PORT=3001
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile

### Contacts
- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get single contact
- `POST /api/contacts` - Create new contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

### Organizations
- `GET /api/organizations` - Get all organizations
- `GET /api/organizations/:id` - Get single organization with contacts
- `POST /api/organizations` - Create new organization
- `PUT /api/organizations/:id` - Update organization
- `DELETE /api/organizations/:id` - Delete organization

### Funds
- `GET /api/funds` - Get all funds
- `GET /api/funds/:id` - Get single fund with investors
- `POST /api/funds` - Create new fund
- `PUT /api/funds/:id` - Update fund
- `DELETE /api/funds/:id` - Delete fund

### Investments
- `GET /api/investments` - Get all investments
- `GET /api/investments/summary` - Get investment summary
- `GET /api/investments/:id` - Get single investment with transactions
- `POST /api/investments` - Create new investment
- `POST /api/investments/:id/transactions` - Add transaction to investment
- `PUT /api/investments/:id` - Update investment
- `DELETE /api/investments/:id` - Delete investment

### Pipeline
- `GET /api/pipeline` - Get all opportunities
- `GET /api/pipeline/summary` - Get pipeline summary by stage
- `GET /api/pipeline/:id` - Get single opportunity
- `POST /api/pipeline` - Create new opportunity
- `PUT /api/pipeline/:id` - Update opportunity
- `DELETE /api/pipeline/:id` - Delete opportunity

### Activities
- `GET /api/activities` - Get all activities
- `GET /api/activities/:id` - Get single activity
- `POST /api/activities` - Create new activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard analytics
- `GET /api/analytics/aum-growth` - Get AUM growth data
- `GET /api/analytics/geographic` - Get geographic distribution
- `GET /api/analytics/conversion-funnel` - Get conversion funnel data

## Database Schema

The database includes the following main tables:
- `users` - User authentication and profiles
- `organizations` - Investment organizations
- `contacts` - Individual contacts within organizations
- `funds` - Investment funds
- `investments` - Investor commitments to funds
- `pipeline` - Sales opportunities and pipeline tracking
- `activities` - Contact activities and interactions
- `investment_transactions` - Detailed transaction history

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Input Validation**: express-validator for all inputs
- **Rate Limiting**: Prevents API abuse
- **CORS Protection**: Configurable cross-origin requests
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Input sanitization

## Development

```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Run database migrations
npm run migrate
```

## Deployment

1. Set `NODE_ENV=production` in your environment
2. Configure your production database
3. Set a strong `JWT_SECRET`
4. Configure `FRONTEND_URL` for CORS
5. Use a process manager like PM2 for production

## Integration with Frontend

Update your React frontend to use these API endpoints by replacing the mock data with actual API calls. Example:

```javascript
// Replace mock data with API calls
const fetchContacts = async () => {
  const response = await fetch('/api/contacts');
  return response.json();
};
```

## Support

For questions or issues, please refer to the API documentation or create an issue in the project repository.