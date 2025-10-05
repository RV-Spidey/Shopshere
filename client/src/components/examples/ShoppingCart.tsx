import ShoppingCart from '../ShoppingCart'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function ShoppingCartExample() {
  const [open, setOpen] = useState(false)
  
  const mockItems = [
    {
      id: '1',
      customerId: 'customer-1',
      productId: 'product-1',
      quantity: 1,
      product: {
        id: 'product-1',
        name: 'Premium Wireless Headphones',
        price: '199.99',
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&crop=center",
        description: 'Premium wireless headphones with noise cancellation',
        categoryId: 'electronics',
        stock: 10,
        rating: '4.8',
        createdAt: new Date()
      }
    },
    {
      id: '2',
      customerId: 'customer-1',
      productId: 'product-2',
      quantity: 2,
      product: {
        id: 'product-2',
        name: 'Smart Watch Pro',
        price: '299.99',
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop&crop=center",
        description: 'Advanced smartwatch with health monitoring',
        categoryId: 'electronics',
        stock: 5,
        rating: '4.6',
        createdAt: new Date()
      }
    }
  ]

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Cart</Button>
      <ShoppingCart open={open} onOpenChange={setOpen} items={mockItems} />
    </div>
  )
}
