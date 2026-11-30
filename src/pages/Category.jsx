import { useParams } from 'react-router-dom'
import ProductListing from '../components/ProductListing'
import NotFound from './NotFound'
import { getCategory } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function Category() {
  const { slug } = useParams()
  const { tr } = useStore()
  const category = getCategory(slug)
  if (!category) return <NotFound />
  return (
    <ProductListing
      key={category.slug}
      fixedCategory={category.slug}
      title={tr(category.name)}
      subtitle={tr(category.blurb)}
      banner={category.image}
    />
  )
}
