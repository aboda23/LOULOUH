import ProductListing from '../components/ProductListing'
import { useStore } from '../context/StoreContext'

export default function Shop() {
  const { t } = useStore()
  return <ProductListing title={t('shop_title')} subtitle={t('shop_sub')} />
}
