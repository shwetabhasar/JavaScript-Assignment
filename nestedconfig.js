const defaultConfig = {
    browser: "Chrome",
    reporter: {
        type: "list",
        enabled: true
    }
};

const customConfig = {
    reporter: {
        type: "html"
    }
};

const finalConfig = {
    ...defaultConfig,
    ...customConfig,
    reporter: {
        ...defaultConfig.reporter,
        ...customConfig.reporter
    }
};

console.log(finalConfig); 