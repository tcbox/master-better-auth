export const getEnv = (key: string, defaultValue?: string): string => {
  const value = process.env[key];
  const finalvalue = value || defaultValue;

  if (!finalvalue)
    throw new Error(
      `❌ Fatal Error: Environment variable srting:'${key}' is missing.`
    );

  return finalvalue;
};

export const getEnvNum = (key: string, defaultValue?: string): number => {
  const value = getEnv(key, defaultValue);
  const num = Number(value);
  if (isNaN(num)) {
    throw new Error(
      "`❌ Fatal Error: Environment variable number:'${num}'  is missing.`;"
    );
  }
  return num;
};

// =======================
// DATABASE
// =======================
export const DB_USER = getEnv("DB_USER");
export const DB_PASSWORD = getEnv("DB_PASSWORD");
export const DB_NAME = getEnv("DB_NAME");

export const DATABASE_URL = getEnv("DATABASE_URL");

// =======================
// BETTER AUTH
// =======================
export const BETTER_AUTH_SECRET = getEnv("BETTER_AUTH_SECRET");
export const BETTER_AUTH_URL = getEnv("BETTER_AUTH_URL");

// =======================
// TIME BASED VALUES (seconds → number)
// =======================
export const MAX_AGE_1_MIN = getEnvNum("MAX_AGE_1_MIN");
export const MAX_AGE_5_MIN = getEnvNum("MAX_AGE_5_MIN");
export const MAX_AGE_15_MIN = getEnvNum("MAX_AGE_15_MIN");

export const MAX_AGE_1_HOUR = getEnvNum("MAX_AGE_1_HOUR");
export const MAX_AGE_1_DAY = getEnvNum("MAX_AGE_1_DAY");
export const MAX_AGE_1_WEEK = getEnvNum("MAX_AGE_1_WEEK");
export const MAX_AGE_1_MONTH = getEnvNum("MAX_AGE_1_MONTH");
export const MAX_AGE_1_YEAR = getEnvNum("MAX_AGE_1_YEAR");

// =======================
// JWT EXPIRY MATRIX (string based like 1m, 1h, 1d)
// =======================
export const JWT_1_MIN = getEnv("JWT_1_MIN");
export const JWT_5_MIN = getEnv("JWT_5_MIN");
export const JWT_10_MIN = getEnv("JWT_10_MIN");
export const JWT_15_MIN = getEnv("JWT_15_MIN");

export const JWT_30_MIN = getEnv("JWT_30_MIN");
export const JWT_1_HOUR = getEnv("JWT_1_HOUR");
export const JWT_6_HOUR = getEnv("JWT_6_HOUR");
export const JWT_12_HOUR = getEnv("JWT_12_HOUR");

export const JWT_1_DAY = getEnv("JWT_1_DAY");
export const JWT_7_DAY = getEnv("JWT_7_DAY");
export const JWT_15_DAY = getEnv("JWT_15_DAY");
export const JWT_30_DAY = getEnv("JWT_30_DAY");

export const JWT_3_MONTH = getEnv("JWT_3_MONTH");
export const JWT_6_MONTH = getEnv("JWT_6_MONTH");
export const JWT_1_YEAR = getEnv("JWT_1_YEAR");
