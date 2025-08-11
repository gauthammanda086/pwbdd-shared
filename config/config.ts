// src/config/config.ts

type Environment = 'qa' | 'staging' | 'production'|'productionsupport';

interface EnvironmentConfig {
  baseUrl: string;
}

const environments: Record<Environment, EnvironmentConfig> = {
  qa: {
    baseUrl: "https://qa.snapdealership.com/",
  },
  staging: {
    baseUrl: "https://staging.snapdealership.com/",
  },
  production: {
    baseUrl: "https://inventory.qa-automation.tradependingapp.com",
    //https://turbo.inventory.test.tradepending.com/
  },
  productionsupport:{
    baseUrl: "https://tps.inventory.test.tradepending.com/",
  }
};

export const getCurrentEnv = (): Environment => 
  (process.env.TEST_ENV as Environment) || 'qa';

export const getConfig = (env: Environment = getCurrentEnv()): EnvironmentConfig => environments[env];