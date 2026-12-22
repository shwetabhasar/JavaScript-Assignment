//Config Merging
const defaultConfig = {
    browser: "Chrome",
    timeout: 30000,
    headless: true,
    retries: 1
};

const customConfig = {
    browser: "Firefox",
    timeout: 50000
};

const finalConfig = {
    ...defaultConfig,
    ...customConfig
};

console.log(finalConfig);