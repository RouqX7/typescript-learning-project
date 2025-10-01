# 🏪 E-Commerce Learning Platform

## 📋 Project Overview

This is a **TypeScript backend learning project** focused on teaching clean architecture principles through building an **E-Commerce Platform**. The project includes multiple complex entities with relationships to practice:

- **Clean Architecture** (Controllers → Services → Repositories → Models)
- **Design Patterns** (Repository, Factory, Strategy, Observer)
- **Database Design** (Relationships, Indexing, Migrations)
- **API Design** (RESTful endpoints, validation, error handling)
- **Testing Strategies** (Unit, Integration, Mocking)
- **TypeScript Best Practices** (Types, Interfaces, Generics)

## 🎯 Learning Objectives

1. **Entity Relationship Modeling** - Multiple interconnected entities
2. **Service Layer Architecture** - Business logic separation
3. **Repository Pattern** - Data access abstraction
4. **Validation & Error Handling** - Input validation and error management
5. **Testing Patterns** - Comprehensive testing strategies
6. **TypeScript Advanced Features** - Generics, utility types, decorators

## 🛠️ Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Validation**: Joi
- **Testing**: Jest + Postman (API testing)
- **Project Structure**: Monorepo (backend + frontend)

## 📊 Core Entities (Models)

### 1. **User** - Customer Management
- User profiles, authentication, preferences
- Multiple user roles (Customer, Admin, Vendor)

### 2. **Product** - Catalog Management  
- Product information, categories, inventory
- Complex pricing, variants, attributes

### 3. **Order** - Transaction Processing
- Order lifecycle, status tracking
- Payment processing, shipping

### 4. **Cart** - Shopping Experience
- Session management, item management
- Cart persistence, calculations

### 5. **Category** - Product Organization
- Hierarchical categories, filtering
- SEO and navigation structure

### 6. **Review** - Customer Feedback
- Rating system, moderation
- Product and seller reviews

### 7. **Address** - Location Management
- Multiple addresses per user
- Shipping and billing separation

### 8. **Payment** - Financial Transactions
- Multiple payment methods
- Transaction history, refunds

## 🏗️ Architecture Layers

```
Controllers → Services → Repositories → Firebase
     ↓           ↓           ↓          ↓
   Routes    Business    Data Access  Firestore
```

## 📁 Project Structure

```
typescript-learning-project/
├── backend/              # TypeScript Express backend
│   ├── src/
│   │   ├── controllers/  # API endpoints
│   │   ├── services/     # Business logic
│   │   ├── repositories/ # Data access layer
│   │   ├── models/       # Firebase collections
│   │   ├── middleware/   # Auth, validation
│   │   └── routes/       # API routes
│   ├── tests/           # Jest unit tests
│   ├── package.json     # Backend dependencies
│   ├── tsconfig.json    # TypeScript config
│   └── jest.config.js   # Testing config
├── frontend/            # React/TypeScript frontend (Phase 2)
│   ├── src/             # React components
│   ├── public/          # Static assets
│   ├── package.json     # Frontend dependencies
│   └── tailwind.config.js # Tailwind CSS config
├── shared/              # Shared types/interfaces
└── docs/               # API documentation & Postman collections
```

## 🚀 Getting Started

### Backend Setup
```bash
cd backend
npm install          # Install backend dependencies
npm run dev          # Start backend server
```

### Frontend Setup (Phase 2)
```bash
cd frontend
npm install          # Install frontend dependencies
npm start            # Start frontend development server
```

### Testing with Postman
- Import API collection from `docs/postman/`
- Set up Firebase Auth tokens for protected endpoints
- Test all CRUD operations for each entity

> **Note**: Each folder (`backend/`, `frontend/`) has its own `package.json` and requires separate `npm install` commands to avoid dependency conflicts.

## 📚 Learning Path

1. **Week 1**: Models & Types - Define all entities and Firebase collections
2. **Week 2**: Repositories - Implement Firebase data access layer
3. **Week 3**: Services - Build business logic with Firebase Auth integration
4. **Week 4**: Controllers - Create API endpoints with Firebase middleware
5. **Week 5**: Testing - Jest unit tests + Postman API testing
6. **Week 6**: Advanced Features - Firebase security rules, caching, validation
7. **Week 7**: Frontend Integration - React app consuming the API

Perfect for learning TypeScript with Firebase and clean architecture! 🎓
