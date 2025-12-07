// Simple test script to verify deployment configuration
console.log('Testing deployment configuration...');

// Check if required environment variables are set
const requiredEnvVars = ['PORT', 'DB_HOST', 'DB_USER', 'DB_NAME', 'JWT_SECRET'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.warn('Warning: Missing environment variables:', missingEnvVars);
} else {
  console.log('All required environment variables are set.');
}

// Check Node.js version
const nodeVersion = process.version;
console.log('Node.js version:', nodeVersion);

// Check if we're in production or development
const nodeEnv = process.env.NODE_ENV || 'development';
console.log('Environment:', nodeEnv);

console.log('Deployment configuration test completed.');