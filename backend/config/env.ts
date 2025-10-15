// Load environment variables first, before any other imports
import dotenv from 'dotenv';
import path from 'path';

// Load .env.local file
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Verify required environment variables
const requiredEnvVars = [
	'FIREBASE_PROJECT_ID',
	'FIREBASE_PRIVATE_KEY',
	'FIREBASE_CLIENT_EMAIL',
	'FIREBASE_API_KEY',
	'FIREBASE_AUTH_DOMAIN',
	'FIREBASE_STORAGE_BUCKET'
];

const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
	console.error('❌ Missing required environment variables:', missingVars);
	process.exit(1);
}

console.log('✅ Environment variables loaded successfully');

