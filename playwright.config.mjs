import {defineConfig,devices} from '@playwright/test';
const chrome=process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{};
export default defineConfig({testDir:'tests',testMatch:'*.spec.mjs',timeout:45000,retries:1,workers:2,reporter:'list',use:{baseURL:'http://localhost:4788',locale:'he-IL'},
webServer:{command:'node scripts/test-server.mjs',url:'http://localhost:4788/',reuseExistingServer:true,timeout:90000},
projects:[{name:'phone',use:{...devices['iPhone 14'],browserName:'chromium',launchOptions:chrome,defaultBrowserType:'chromium'}},{name:'tablet',grep:/@layout/,use:{viewport:{width:820,height:1180},browserName:'chromium',launchOptions:chrome}},{name:'computer',grep:/@layout|@tools/,use:{viewport:{width:1366,height:850},browserName:'chromium',launchOptions:chrome}},
...(process.env.WEBKIT?[{name:'safari',grep:/@layout|@tools|@home/,use:{...devices['iPhone 14'],browserName:'webkit'}}]:[])]});
