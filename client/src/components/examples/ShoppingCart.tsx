import ShoppingCart from '../ShoppingCart'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import headphonesImage from '@assets/generated_images/Wireless_headphones_product_69069bc7.png'
import smartwatchImage from '@assets/generated_images/Smartwatch_product_photo_d6144e07.png'

export default function ShoppingCartExample() {
  const [open, setOpen] = useState(false)
  
  const mockItems = [
    {
      id: '1',
      name: 'Premium Wireless Headphones',
      price: 199.99,
      quantity: 1,
      image: headphonesImage
    },
    {
      id: '2',
      name: 'Smart Watch Pro',
      price: 299.99,
      quantity: 2,
      image: smartwatchImage
    }
  ]

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Cart</Button>
      <ShoppingCart open={open} onOpenChange={setOpen} items={mockItems} />
    </div>
  )
}
