import CategoryCard from '../CategoryCard'

export default function CategoryCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <CategoryCard
        id="electronics"
        name="Electronics"
        image="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=400&fit=crop&crop=center"
        productCount={250}
      />
    </div>
  )
}
