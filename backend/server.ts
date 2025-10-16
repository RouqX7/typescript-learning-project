// Load environment variables FIRST, before any other imports
import './config/env';

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
// import { createUserRoutes } from './routes/user.routes';
import ErrorHandler from './utils/errorHandler';

// Debug environment variables after loading
console.log('🔍 Environment Variables Debug:');
console.log('Project ID:', process.env['FIREBASE_PROJECT_ID'] ? '✅ Loaded' : '❌ Missing');
console.log('API Key:', process.env['FIREBASE_API_KEY'] ? '✅ Loaded' : '❌ Missing');
console.log('Auth Domain:', process.env['FIREBASE_AUTH_DOMAIN'] ? '✅ Loaded' : '❌ Missing');
console.log('Storage Bucket:', process.env['FIREBASE_STORAGE_BUCKET'] ? '✅ Loaded' : '❌ Missing');
console.log('App ID:', process.env['FIREBASE_APP_ID'] ? '✅ Loaded' : '❌ Missing');

const app = express();
const PORT = process.env['PORT'] || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
	res.json({ 
		status: 'OK', 
		timestamp: new Date().toISOString(),
		service: 'Folio.dev Backend API',
		firebase: {
			projectId: process.env['FIREBASE_PROJECT_ID'],
			authDomain: process.env['FIREBASE_AUTH_DOMAIN']
		}
	});
});

// API Routes
// app.use('/api/users', createUserRoutes());

// 404 handler
app.use((req, res) => {
	res.status(404).json({
		success: false,
		message: 'API endpoint not found',
		path: req.originalUrl
	});
});

// Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
	ErrorHandler.handle(res, err, 'Global error handler');
});

// Start server
app.listen(PORT, () => {
	console.log(`🚀 Server running on port ${PORT}`);
	console.log(`📊 Health check: http://localhost:${PORT}/health`);
	console.log(`👥 Users API: http://localhost:${PORT}/api/users`);
	console.log(`🔥 Firebase Project: ${process.env['FIREBASE_PROJECT_ID'] ? '✅ Connected' : '❌ Missing'}`);
	console.log(`🔑 Firebase Auth: ${process.env['FIREBASE_AUTH_DOMAIN'] ? '✅ Ready' : '❌ Missing'}`);
});

export default app;

