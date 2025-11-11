"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import {
  Heart,
  Star,
  ShoppingCart,
  MessageCircle,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Check,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Dummy data with real images
const productData = {
  id: "1",
  name: "Premium Wireless Headphones Pro Max",
  brand: "AudioTech",
  price: 299.99,
  originalPrice: 399.99,
  discount: 25,
  rating: 4.8,
  reviewCount: 2847,
  inStock: true,
  stockCount: 23,
  description:
    "Experience unparalleled audio quality with our flagship wireless headphones. Featuring advanced noise cancellation, 40-hour battery life, and premium materials for ultimate comfort during extended listening sessions.",
  features: [
    "Active Noise Cancellation",
    "40-hour battery life",
    "Premium leather cushions",
    "Bluetooth 5.3 connectivity",
    "Quick charge: 5 min = 3 hours",
    "Multi-device pairing",
  ],
  images: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=600&fit=crop",
  ],
  colors: [
    { name: "Midnight Black", value: "#000000", available: true },
    { name: "Pearl White", value: "#FFFFFF", available: true },
    { name: "Rose Gold", value: "#E8B4B8", available: true },
    { name: "Space Gray", value: "#8E8E93", available: false },
  ],
  sizes: ["One Size"],
  category: "Electronics",
  tags: ["Wireless", "Premium", "Noise Cancelling"],
}

const reviews = [
  {
    id: 1,
    user: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
    rating: 5,
    date: "2024-01-15",
    title: "Absolutely Amazing!",
    content:
      "These headphones exceeded my expectations. The sound quality is incredible and the noise cancellation works perfectly. Worth every penny!",
    helpful: 24,
    verified: true,
  },
  {
    id: 2,
    user: "Mike Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    rating: 4,
    date: "2024-01-10",
    title: "Great value for money",
    content:
      "Really impressed with the build quality and battery life. Only minor complaint is they can get a bit warm during long sessions.",
    helpful: 18,
    verified: true,
  },
  {
    id: 3,
    user: "Emma Davis",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
    rating: 5,
    date: "2024-01-08",
    title: "Perfect for work from home",
    content:
      "The noise cancellation is a game changer for video calls. Crystal clear audio and very comfortable for all-day wear.",
    helpful: 31,
    verified: true,
  },
]

const relatedProducts = [
  {
    id: 2,
    name: "Wireless Earbuds Pro",
    price: 149.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop",
    rating: 4.6,
    reviewCount: 1234,
  },
  {
    id: 3,
    name: "Gaming Headset Elite",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=300&h=300&fit=crop",
    rating: 4.7,
    reviewCount: 856,
  },
  {
    id: 4,
    name: "Studio Monitor Headphones",
    price: 349.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1558756520-22cfe5d382ca?w=300&h=300&fit=crop",
    rating: 4.9,
    reviewCount: 567,
  },
  {
    id: 5,
    name: "Bluetooth Speaker Max",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
    rating: 4.5,
    reviewCount: 2341,
  },
]

export default function ProductPage() {
  const params = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(productData.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeTab, setActiveTab] = useState("reviews")

  const handleWhatsAppDeal = () => {
    const phoneNumber = "+1234567890"
    const message = `Hi! I'm interested in the ${productData.name} for $${productData.price}. Can we discuss a deal?`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const handleAddToCart = () => {
    console.log("Added to cart:", { product: productData, quantity, color: selectedColor })
  }

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted)
  }

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % productData.images.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + productData.images.length) % productData.images.length)
  }

  return (
    <div className="min-h-screen bg-bk-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-tx-tertiary mb-6">
          <span className="cursor-pointer hover:text-tx-secondary">Home</span>
          <span>/</span>
          <span className="cursor-pointer hover:text-tx-secondary">{productData.category}</span>
          <span>/</span>
          <span className="text-tx-body font-medium">{productData.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div className="space-y-3">
            <div className="relative group">
              <div className="aspect-square bg-bk-muted rounded-xl overflow-hidden">
                <Image
                  src={productData.images[selectedImage] || "/placeholder.svg"}
                  alt={productData.name}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer hover:bg-white"
              >
                <ChevronLeft className="w-4 h-4 text-tx-body" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer hover:bg-white"
              >
                <ChevronRight className="w-4 h-4 text-tx-body" />
              </button>
              <Badge className="absolute top-3 left-3 bg-danger text-white text-xs px-2 py-1">
                {productData.discount}% OFF
              </Badge>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {productData.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImage === index
                      ? "border-primary ring-2 ring-primary-200"
                      : "border-gray-200 hover:border-primary-300"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${productData.name} ${index + 1}`}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <div>
              <p className="text-primary font-medium text-sm mb-1">{productData.brand}</p>
              <h1 className="text-2xl lg:text-3xl font-bold text-tx-title mb-3 font-inter">{productData.name}</h1>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(productData.rating) ? "text-warning fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-tx-body">{productData.rating}</span>
                <span className="text-xs text-tx-secondary">({productData.reviewCount.toLocaleString()} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-3xl font-bold text-tx-title">${productData.price}</span>
                <span className="text-lg text-tx-tertiary line-through">${productData.originalPrice}</span>
                <Badge variant="destructive" className="text-xs px-2 py-1 bg-danger">
                  Save ${(productData.originalPrice - productData.price).toFixed(2)}
                </Badge>
              </div>

              {/* Stock Status */}
              <div className="flex items-center space-x-2 mb-4">
                <div className={`w-2 h-2 rounded-full ${productData.inStock ? "bg-success" : "bg-danger"}`} />
                <span className={`text-sm font-medium ${productData.inStock ? "text-success" : "text-danger"}`}>
                  {productData.inStock ? `In Stock (${productData.stockCount} left)` : "Out of Stock"}
                </span>
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-sm font-semibold mb-2 text-tx-heading">Color: {selectedColor.name}</h3>
              <div className="flex space-x-2">
                {productData.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => color.available && setSelectedColor(color)}
                    disabled={!color.available}
                    className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${
                      selectedColor.name === color.name
                        ? "border-primary ring-2 ring-primary-200"
                        : "border-gray-300 hover:border-primary-400"
                    } ${!color.available ? "opacity-50 cursor-not-allowed" : ""}`}
                    style={{ backgroundColor: color.value }}
                  >
                    {selectedColor.name === color.name && <Check className="w-4 h-4 text-white mx-auto" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-sm font-semibold mb-2 text-tx-heading">Quantity</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-bk-muted transition-colors cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-12 text-center text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-bk-muted transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex space-x-3">
                <button
                  onClick={handleAddToCart}
                  disabled={!productData.inStock}
                  className="flex-1 bg-primary hover:bg-primary-700 disabled:bg-tx-disabled text-white py-3 px-6 text-sm font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg cursor-pointer flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={handleAddToWishlist}
                  className={`px-4 py-3 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                    isWishlisted
                      ? "bg-danger-50 border-danger text-danger"
                      : "border-gray-300 text-tx-secondary hover:border-primary hover:text-primary"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleWhatsAppDeal}
                  className="flex-1 bg-success hover:bg-green-600 text-white py-3 px-6 text-sm font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg cursor-pointer flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Deal on WhatsApp</span>
                </button>
                <button className="px-4 py-3 rounded-lg border-2 border-gray-300 text-tx-secondary hover:border-primary hover:text-primary transition-all duration-300 transform hover:scale-105 cursor-pointer">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="bg-bk-subtle rounded-lg p-4">
              <h3 className="text-sm font-semibold mb-3 text-tx-heading">Key Features</h3>
              <ul className="space-y-1">
                {productData.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-xs text-tx-body">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-primary-50 rounded-lg">
                <Truck className="w-6 h-6 text-primary mx-auto mb-1" />
                <p className="text-xs font-medium text-tx-body">Free Shipping</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <Shield className="w-6 h-6 text-success mx-auto mb-1" />
                <p className="text-xs font-medium text-tx-body">2 Year Warranty</p>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <RotateCcw className="w-6 h-6 text-warning mx-auto mb-1" />
                <p className="text-xs font-medium text-tx-body">30 Day Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-12">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold mb-3 text-tx-title">Product Description</h2>
              <p className="text-tx-body leading-relaxed text-sm">{productData.description}</p>
            </CardContent>
          </Card>
        </div>

        {/* Reviews and Related Products Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 bg-bk-muted">
            <TabsTrigger
              value="reviews"
              className="text-sm py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Reviews ({productData.reviewCount})
            </TabsTrigger>
            <TabsTrigger
              value="related"
              className="text-sm py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Related Products
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reviews" className="space-y-4">
            <div className="grid gap-4">
              {reviews.map((review) => (
                <Card key={review.id} className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.user} />
                        <AvatarFallback className="text-xs">{review.user.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="text-sm font-semibold text-tx-heading">{review.user}</h4>
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs mt-1">
                                Verified Purchase
                              </Badge>
                            )}
                          </div>
                          <span className="text-xs text-tx-tertiary">{review.date}</span>
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < review.rating ? "text-warning fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-semibold text-tx-body">{review.title}</span>
                        </div>
                        <p className="text-xs text-tx-body mb-2 leading-relaxed">{review.content}</p>
                        <div className="flex items-center space-x-3 text-xs text-tx-tertiary">
                          <button className="hover:text-tx-secondary cursor-pointer">Helpful ({review.helpful})</button>
                          <button className="hover:text-tx-secondary cursor-pointer">Reply</button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="related">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 shadow-sm"
                >
                  <CardContent className="p-3">
                    <div className="aspect-square bg-bk-muted rounded-lg overflow-hidden mb-3">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-sm font-semibold mb-2 group-hover:text-primary transition-colors text-tx-heading">
                      {product.name}
                    </h3>
                    <div className="flex items-center space-x-1 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(product.rating) ? "text-warning fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-tx-tertiary">({product.reviewCount})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-tx-title">${product.price}</span>
                      <span className="text-xs text-tx-tertiary line-through">${product.originalPrice}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
