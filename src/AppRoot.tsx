import { StrictMode } from 'react'
import App from './App'
import { CartProvider } from './cart/CartContext'
import { CurrencyProvider } from './commerce/CurrencyContext'
import { LocaleProvider } from './i18n/LocaleContext'

export function AppRoot() {
  return (
    <StrictMode>
      <LocaleProvider>
        <CurrencyProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </CurrencyProvider>
      </LocaleProvider>
    </StrictMode>
  )
}
