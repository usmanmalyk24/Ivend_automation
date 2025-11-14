const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const preprocessor = require("@badeball/cypress-cucumber-preprocessor");
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
      baseUrl: 'https://ivend.com/',
     env: {
    qa: {
      client: 'https://ivend.com/'
    }
  },
    pageLoadTimeout: 60000,
    defaultCommandTimeout: 30000,
    experimentalOriginDependencies: true,
    experimentalRunAllSpecs: true,
    viewportHeight:768,
    viewportWidth: 1366,
    video: true,
    chromeWebSecurity:false,
    specPattern: "**/*.feature", // ✅ Make sure this points correctly
    excludeSpecPattern: ["**/pages/*"], 
    videosFolder: "cypress/videos",
    screenshotsFolder: "cypress/reports/screenshots",
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      charts: true,
      reportPageTitle: "custom-title",
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false,
      overwrite: false,
    },

    setupNodeEvents(on, config) {
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin.default(config)],
        })
      );  
      
      
      preprocessor.addCucumberPreprocessorPlugin(on, config);
      require("cypress-mochawesome-reporter/plugin")(on);

      return config;
    },
  },
});