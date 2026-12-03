// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Synchronous generation checks close the final await-to-submit cancellation window.
let generation=0;
export const ruleExecutionGeneration=()=>generation;
export const invalidateRuleExecution=()=>++generation;
