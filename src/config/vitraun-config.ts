import { TRYON_ENV_KEYS } from '../constants/tryon-env-keys'

const readEnvValue = (key: string): string | undefined => {
  const raw = process.env[key]
  if (typeof raw !== 'string') return undefined
  const trimmed = raw.trim()
  return trimmed.length > 0 ? trimmed : undefined
}

const readRequiredEnv = (key: string): string => {
  const value = readEnvValue(key)
  if (!value) {
    throw new Error(`Missing ${key} in .env — copy .env.example to .env`)
  }
  return value
}

const readOptionalPort = (key: string): number | undefined => {
  const raw = readEnvValue(key)
  if (!raw) return undefined
  const parsed = Number.parseInt(raw, 10)
  if (Number.isNaN(parsed)) {
    throw new Error(`Invalid port in ${key}: ${raw}`)
  }
  return parsed
}

export type VitraunConfig = {
  readonly merchantId: string
  readonly widgetId: string
  readonly lang: string
  readonly env?: string
  readonly apiPort?: number
  readonly appPort?: number
  readonly isolatedSku?: string
  readonly currencySymbol: string
  readonly bundleId: string
  readonly packageName: string
}

export const getVitraunConfig = (): VitraunConfig => ({
  merchantId: readRequiredEnv(TRYON_ENV_KEYS.merchantId),
  widgetId: readRequiredEnv(TRYON_ENV_KEYS.widgetId),
  lang: readRequiredEnv(TRYON_ENV_KEYS.lang),
  env: readEnvValue(TRYON_ENV_KEYS.env),
  apiPort: readOptionalPort(TRYON_ENV_KEYS.apiPort),
  appPort: readOptionalPort(TRYON_ENV_KEYS.appPort),
  isolatedSku: readEnvValue(TRYON_ENV_KEYS.isolatedSku),
  currencySymbol: readRequiredEnv(TRYON_ENV_KEYS.currencySymbol),
  bundleId: readRequiredEnv(TRYON_ENV_KEYS.bundleId),
  packageName: readRequiredEnv(TRYON_ENV_KEYS.packageName),
})
