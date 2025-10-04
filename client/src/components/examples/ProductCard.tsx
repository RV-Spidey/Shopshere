import ProductCard from '../ProductCard'
import productImage from '@assets/generated_images/Wireless_headphones_product_69069bc7.png'

export default function ProductCardExample() {
  return (
    <div className="p-4 max-w-xs">
      <ProductCard
        id="1"
        name="Premium Wireless Headphones"
        price={199.99}
        image={productImage}
        rating={4.8}
        inStock={true}
      />
    </div>
  )
}
