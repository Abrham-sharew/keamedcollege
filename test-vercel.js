// Simple test script to verify Vercel deployment configuration
console.log('Testing Vercel deployment configuration...');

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

// Check for Vercel-specific environment variables
if (process.env.VERCEL_ENV) {
  console.log('Vercel environment:', process.env.VERCEL_ENV);
  if (process.env.DATABASE_URL) {
    console.log('Database URL is set for Vercel deployment');
  }
}

console.log('Vercel deployment configuration test completed.');