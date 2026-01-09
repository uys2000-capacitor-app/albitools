/**
 * Verilen masraf ve istenen kârı elde etmek için ürünün hangi fiyata listelenmesi gerektiğini hesaplar.
 *
 * @param cost Ürünün üretim/tedarik masrafı (Masraf Değeri).
 * @param desiredProfit Elde etmek istenen net kâr miktarı (İstenen Kâr).
 * @returns Ürünü listelemeniz gereken minimum satış fiyatı.
 */
export function calculateListingPrice(cost: number, desiredProfit: number, isPremium: boolean) {
  const TAX_FEE = isPremium ? 0.04 : 0.08
  const SETUP_FEE = 0.025

  // Formulas
  // IncomeWithoutFee = SellPrice - (SellPrice * TaxFee) - (SellPrice * SETUP_FEE)
  // SellPrice = IncomeWithoutFee / (1 - TaxFee - SETUP_FEE)
  const IncomeWithoutFee = cost + desiredProfit
  const sellPrice = Math.round(IncomeWithoutFee / (1 - TAX_FEE - SETUP_FEE))
  const sellTax = Math.round(sellPrice * TAX_FEE)
  const sellFee = Math.round(sellPrice * SETUP_FEE)
  const sellIncome = Math.round(sellPrice - sellTax)
  const sellIncomeWithoutFee = Math.round(sellPrice - sellTax - sellFee)
  return {
    sellPrice,
    sellTax,
    sellFee,
    sellIncome,
    sellIncomeWithoutFee,
  }
}
