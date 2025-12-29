/*
 * @Author: li.xiaolong li.xiaolong@shuluntc.com
 * @Date: 2025-12-26 16:37:04
 * @LastEditors: li.xiaolong li.xiaolong@shuluntc.com
 * @LastEditTime: 2025-12-29 15:49:41
 * @FilePath: /learn-hub-client/eslint.config.mjs
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE.
 */
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettierConfig from 'eslint-config-prettier'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierConfig,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'node_modules/**',
    'next-env.d.ts',
    '.history/**',
    './src/api/generated',
  ]),
])

export default eslintConfig
