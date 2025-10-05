import ProductCard from '../ProductCard'

export default function ProductCardExample() {
  return (
    <div className="p-4 max-w-xs">
      <ProductCard
        id="1"
        name="Premium Wireless Headphones"
        price="199.99"
        image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&crop=center"
        rating="4.8"
        inStock={true}
      />
    </div>
  )
}
