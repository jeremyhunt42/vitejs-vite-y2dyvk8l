# 400CRM - Asset Management CRM

A comprehensive Customer Relationship Management system designed specifically for asset management firms, built with React, TypeScript, and Node.js.

## 🚀 Features

- **Contact Management**: Track investors, prospects, consultants, and service providers
- **Fund Management**: Monitor fund performance, fundraising progress, and investor relations
- **Pipeline Tracking**: Manage sales opportunities through customizable stages
- **Investment Tracking**: Detailed investment records with transaction history
- **Analytics Dashboard**: Comprehensive reporting and performance metrics
- **Activity Logging**: Track all interactions and follow-ups
- **Organization Management**: Handle institutional relationships

## 🛠️ Tech Stack

### Frontend
- **React 19** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Recharts** for data visualization
- **React Hook Form** for form management
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **MySQL/PostgreSQL** database support
- **JWT Authentication** with bcrypt
- **Input validation** with express-validator
- **Rate limiting** and security middleware

### DevOps
- **Docker** containerization
- **Docker Compose** for multi-service setup
- **Health checks** and service monitoring

## 🚀 Quick Start

### Development with Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/yourusername/400crm.git
cd 400crm

# Run development environment
./scripts/docker-dev.sh

# Access the application
# Frontend: http://localhost:5173
# Backend API: http://localhost:3001
# Database: localhost:3306
```

### Manual Development Setup

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Set up database (see INTEGRATION_GUIDE.md)
mysql -u your_username -p your_database < src/migrations/schema.sql

# Start backend server
npm run dev

# In another terminal, start frontend
cd ..
npm run dev
```

### Production Deployment

```bash
# Build and run with Docker
./scripts/docker-setup.sh

# Access at http://localhost:3001
```

## 📊 Database Schema

The application includes a comprehensive database schema with:
- User authentication and roles
- Contact and organization management
- Fund and investment tracking
- Pipeline opportunity management
- Activity logging and transaction history

## 🔧 Configuration

### Environment Variables

Copy `server/.env.example` to `server/.env` and configure:

```env
# Database
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=crm_400
DB_USER=your_username
DB_PASSWORD=your_password

# Authentication
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=24h

# Server
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## 📚 Documentation

- [Integration Guide](INTEGRATION_GUIDE.md) - Step-by-step setup instructions
- [API Documentation](server/README.md) - Complete API reference
- [Docker Setup](scripts/) - Container deployment guides

## 🏗️ Architecture

```
400CRM/
├── src/                    # Frontend React application
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── lib/               # Utilities and helpers
│   └── types/             # TypeScript type definitions
├── server/                # Backend API server
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── config/        # Database and app configuration
│   │   └── migrations/    # Database schema
├── scripts/               # Setup and deployment scripts
└── docker-compose.yml     # Container orchestration
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Check the [Integration Guide](INTEGRATION_GUIDE.md)
- Review the [API Documentation](server/README.md)
- Open an issue for bugs or feature requests

---

Built with ❤️ for asset management professionals