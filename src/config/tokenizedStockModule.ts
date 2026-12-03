// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function isTokenizedStockModuleEnabled(): boolean {
	return process.env.TOKENIZED_STOCK_MODULE_ENABLED?.trim().toLowerCase() === "true";
}
