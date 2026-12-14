import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const reactConfig = require('./configs/eslint/react.js')

export default reactConfig
