/** Maps runtime config fields to `.env` variable names (no secret values). */
export const TRYON_ENV_KEYS = {
  merchantId: 'EXPO_PUBLIC_TRYON_MERCHANT_ID',
  widgetId: 'EXPO_PUBLIC_TRYON_WIDGET_ID',
  env: 'EXPO_PUBLIC_TRYON_ENV',
  apiPort: 'EXPO_PUBLIC_TRYON_API_PORT',
  appPort: 'EXPO_PUBLIC_TRYON_APP_PORT',
  lang: 'EXPO_PUBLIC_TRYON_LANG',
  isolatedSku: 'EXPO_PUBLIC_TRYON_ISOLATED_SKU',
  currencySymbol: 'EXPO_PUBLIC_TRYON_CURRENCY_SYMBOL',
  bundleId: 'EXPO_PUBLIC_TRYON_BUNDLE_ID',
  packageName: 'EXPO_PUBLIC_TRYON_PACKAGE_NAME',
} as const

export const REQUIRED_TRYON_ENV_KEYS = [
  TRYON_ENV_KEYS.merchantId,
  TRYON_ENV_KEYS.widgetId,
  TRYON_ENV_KEYS.lang,
  TRYON_ENV_KEYS.currencySymbol,
  TRYON_ENV_KEYS.bundleId,
  TRYON_ENV_KEYS.packageName,
] as const
