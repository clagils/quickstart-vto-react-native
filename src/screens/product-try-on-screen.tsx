import { Platform, StyleSheet, View } from 'react-native'
import { VitraunTryOn } from '@vitraun/react-native'
import { handleVitraunCartEvent } from '../cart/handle-vitraun-cart-event'
import { getVitraunConfig } from '../config/vitraun-config'

export const ProductTryOnScreen = () => {
  const config = getVitraunConfig()
  const platform = Platform.OS === 'ios' ? 'ios' : 'android'

  return (
    <View style={styles.tryOn}>
      <VitraunTryOn
        merchantId={config.merchantId}
        widgetId={config.widgetId}
        lang={config.lang}
        env={config.env}
        apiPort={config.apiPort}
        appPort={config.appPort}
        platform={platform}
        bundleId={config.bundleId}
        packageName={config.packageName}
        isolatedSku={config.isolatedSku}
        currencySymbol={config.currencySymbol}
        basketOpensIn="event"
        checkoutOpensIn="event"
        onEvent={(event) => {
          void handleVitraunCartEvent(event.type, event.detail)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  tryOn: {
    flex: 1,
    minHeight: 480,
  },
})
