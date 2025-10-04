/**
 * Environment variables validation utility
 * Ensures all required environment variables are present and valid
 */

interface EnvironmentConfig {
  NEXT_PUBLIC_THIRDWEB_CLIENT_ID: string;
  TW_SECRET_KEY: string;
}

function validateEnvironment(): EnvironmentConfig {
  const requiredEnvVars = {
    NEXT_PUBLIC_THIRDWEB_CLIENT_ID: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID,
    TW_SECRET_KEY: process.env.TW_SECRET_KEY,
  };

  const missingVars: string[] = [];
  
  for (const [key, value] of Object.entries(requiredEnvVars)) {
    if (!value || value.trim() === '') {
      missingVars.push(key);
    }
  }

  if (missingVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(', ')}`
    );
  }

  return requiredEnvVars as EnvironmentConfig;
}

export const env = validateEnvironment();
