enum AppEnvironment {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
  TEST = 'test'
}

interface AppConfig {
  nodeEnv: AppEnvironment;
  port: number;
  databaseUrl: string;
}

class ConfigValidator {

  static validate(env: Record<string, string | undefined>): AppConfig {

    const rawEnv = env.NODE_ENV || 'development';

    if (!Object.values(AppEnvironment).includes(rawEnv as AppEnvironment)) {
        throw new Error(`Invalid NODE_ENV: ${rawEnv}`);
    }

    const rawPort = env.PORT;
    if (!rawPort) {
        throw new Error("Missing variable: PORT");
    }
    const port = parseInt(rawPort, 10);
    if (isNaN(port)) {
        throw new Error("Invalid PORT: Must be a number");
    }

    const databaseUrl = env.DATABASE_URL;
    if (!databaseUrl) {
        throw new Error("Missing variable: DATABASE_URL");
    }

    return {
      nodeEnv: rawEnv as AppEnvironment,
      port,
      databaseUrl
    };
  }
}

try {
    const config = ConfigValidator.validate(process.env);
    console.log("✅ Config loaded:", config);
} catch (error) {
    console.error("❌ Config failed:", error);
    process.exit(1);
}
