import { ConfigValidator } from './config-validator.js';

try {
    const config = ConfigValidator.validate(process.env);
    console.log("✅ Config loaded:", config);
} catch (error) {
    console.error("❌ Config failed:", error);
    process.exit(1);
}
