import { subtract, divide } from './mathESM.js'

import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const math = require('./math.cjs')

console.log("CommonJS add:", math.add(5,3))
console.log("CommonJS multiply:", math.multiply(4,2))
console.log("ESM subtract:", subtract(10,3))
console.log("ESM divide:", divide(8,2))