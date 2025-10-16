// Load environment variables first, before any other imports
import dotenv from 'dotenv';
import path from 'path';

// Load .env.local file
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Verify required environment variables
const requiredEnvVars = [
	'FIREBASE_PROJECT_ID',
	'FIREBASE_API_KEY',
	'FIREBASE_AUTH_DOMAIN',
	'FIREBASE_STORAGE_BUCKET',
	'FIREBASE_MESSAGING_SENDER_ID',
	'FIREBASE_APP_ID',
	'FIREBASE_MEASUREMENT_ID'
];

const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
	console.error('❌ Missing required environment variables:', missingVars);
	process.exit(1);
}

console.log('✅ Environment variables loaded successfully');

