import CategoryCard from '../CategoryCard'
import categoryImage from '@assets/generated_images/Electronics_category_banner_dec1736c.png'

export default function CategoryCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <CategoryCard
        id="electronics"
        name="Electronics"
        image={categoryImage}
        productCount={250}
      />
    </div>
  )
}
