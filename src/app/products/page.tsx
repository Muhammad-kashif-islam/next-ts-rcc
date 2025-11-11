"use client"

import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import {
  Search,
  Grid,
  List,
  Star,
  Heart,
  ShoppingCart,
  X,
  SlidersHorizontal,
  Zap,
  Shield,
  Truck,
  Phone,
  Eye,
  ArrowUpDown,
} from "lucide-react"
import Image from "next/image"

// Product interface
interface Product {
  id: string
  name: string
  brand: string
  category: string
  subcategory: string
  price: number
  originalPrice?: number
  color: string
  rating: number
  reviews: number
  image: string
  features: string[]
  inStock: boolean
  isNew?: boolean
  isSale?: boolean
  discount?: number
  warranty: string
  energyRating?: string
}

// Enhanced dummy product data
const products: Product[] = [
  {
    id: "1",
    name: "Split AC 1.5 Ton Inverter with Wi-Fi Control",
    brand: "LG",
    category: "Air Conditioners",
    subcategory: "Split AC",
    price: 45000,
    originalPrice: 52000,
    color: "White",
    rating: 4.5,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1631545806609-c2b999c8f4c6?w=400&h=300&fit=crop",
    features: ["Inverter Technology", "Dual Inverter", "Wi-Fi Enabled", "Copper Condenser"],
    inStock: true,
    isSale: true,
    discount: 13,
    warranty: "5 Years Comprehensive",
    energyRating: "5 Star",
  },
  {
    id: "2",
    name: "Window AC 1 Ton Copper Condenser",
    brand: "Voltas",
    category: "Air Conditioners",
    subcategory: "Window AC",
    price: 28000,
    color: "White",
    rating: 4.2,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    features: ["Copper Condenser", "Anti-Bacterial Filter", "Turbo Cool"],
    inStock: true,
    warranty: "3 Years",
    energyRating: "3 Star",
  },
  {
    id: "3",
    name: "Double Door Refrigerator 265L Digital Inverter",
    brand: "Samsung",
    category: "Refrigerators",
    subcategory: "Domestic",
    price: 35000,
    originalPrice: 38000,
    color: "Silver",
    rating: 4.6,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&h=300&fit=crop",
    features: ["Digital Inverter", "Twin Cooling Plus", "Convertible Freezer"],
    inStock: true,
    isNew: true,
    warranty: "10 Years on Compressor",
    energyRating: "4 Star",
  },
  {
    id: "4",
    name: "Chest Deep Freezer 300L Commercial Grade",
    brand: "Blue Star",
    category: "Deep Freezers",
    subcategory: "Chest",
    price: 22000,
    color: "White",
    rating: 4.3,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&h=300&fit=crop",
    features: ["Fast Freeze", "Lock & Key", "Thick Insulation"],
    inStock: true,
    warranty: "2 Years",
  },
  {
    id: "5",
    name: "Water Cooler 20L Stainless Steel",
    brand: "Voltas",
    category: "Water Coolers",
    subcategory: "Direct Cool",
    price: 8500,
    color: "Blue",
    rating: 4.1,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop",
    features: ["Stainless Steel Tank", "Energy Efficient", "Auto Cut-off"],
    inStock: true,
    warranty: "1 Year",
  },
  {
    id: "6",
    name: "Industrial Chiller 5 Ton High Efficiency",
    brand: "Carrier",
    category: "Chillers",
    subcategory: "Industrial",
    price: 125000,
    color: "Gray",
    rating: 4.7,
    reviews: 23,
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop",
    features: ["High Efficiency", "Remote Monitoring", "Variable Speed Drive"],
    inStock: true,
    warranty: "3 Years",
  },
  {
    id: "7",
    name: "Ice Cone Machine Commercial 50kg/day",
    brand: "Hoshizaki",
    category: "Ice Cone Machines",
    subcategory: "Commercial",
    price: 85000,
    color: "Stainless Steel",
    rating: 4.4,
    reviews: 34,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
    features: ["High Production", "Easy Maintenance", "Food Grade Steel"],
    inStock: false,
    warranty: "2 Years",
  },
  {
    id: "8",
    name: "Portable AC 1 Ton Remote Control",
    brand: "Honeywell",
    category: "Air Conditioners",
    subcategory: "Portable AC",
    price: 32000,
    color: "Black",
    rating: 4.0,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1631545806609-c2b999c8f4c6?w=400&h=300&fit=crop",
    features: ["Portable Design", "Remote Control", "Easy Installation"],
    inStock: true,
    isNew: true,
    warranty: "2 Years",
    energyRating: "3 Star",
  },
]

const categories = [
  "Air Conditioners",
  "Refrigerators",
  "Deep Freezers",
  "Chillers",
  "Water Coolers",
  "Ice Cone Machines",
]
const brands = ["LG", "Samsung", "Voltas", "Blue Star", "Carrier", "Hoshizaki", "Honeywell"]
const colors = ["White", "Black", "Silver", "Blue", "Gray", "Stainless Steel"]

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 150000])
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showInStockOnly, setShowInStockOnly] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  // Initialize filters based on URL params
  useEffect(() => {
    const category = searchParams.get("category")
    if (category && categories.includes(category)) {
      setSelectedCategories([category])
    }
  }, [searchParams])

  // Filter products based on all criteria
  const applyFilters = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand)
      const matchesColor = selectedColors.length === 0 || selectedColors.includes(product.color)
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesStock = !showInStockOnly || product.inStock

      return matchesSearch && matchesCategory && matchesBrand && matchesColor && matchesPrice && matchesStock
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "newest":
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [searchTerm, selectedCategories, selectedBrands, selectedColors, priceRange, sortBy, showInStockOnly])

  useEffect(() => {
    setFilteredProducts(applyFilters)
  }, [applyFilters])

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedCategories([])
    setSelectedBrands([])
    setSelectedColors([])
    setPriceRange([0, 150000])
    setShowInStockOnly(false)
  }

  const FilterSection = () => (
    <div className="space-y-5 sm:space-y-6">
      {/* Search */}
      <div className="space-y-2 sm:space-y-3">
        <Label className="text-sm sm:text-base font-semibold text-tx-title">Search Products</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-tx-secondary" />
          <Input
            placeholder="Search by name or brand..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-10 sm:h-11"
          />
        </div>
      </div>

      <Separator />

      {/* Categories */}
      <div className="space-y-3 sm:space-y-4">
        <Label className="text-sm sm:text-base font-semibold text-tx-title">Categories</Label>
        <div className="space-y-2 sm:space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-3">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedCategories([...selectedCategories, category])
                  } else {
                    setSelectedCategories(selectedCategories.filter((c) => c !== category))
                  }
                }}
              />
              <Label
                htmlFor={category}
                className="text-sm font-normal cursor-pointer hover:text-primary transition-colors"
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Brands */}
      <div className="space-y-3 sm:space-y-4">
        <Label className="text-sm sm:text-base font-semibold text-tx-title">Brands</Label>
        <div className="space-y-2 sm:space-y-3">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-3">
              <Checkbox
                id={brand}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedBrands([...selectedBrands, brand])
                  } else {
                    setSelectedBrands(selectedBrands.filter((b) => b !== brand))
                  }
                }}
              />
              <Label
                htmlFor={brand}
                className="text-sm font-normal cursor-pointer hover:text-primary transition-colors"
              >
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Colors */}
      <div className="space-y-3 sm:space-y-4">
        <Label className="text-sm sm:text-base font-semibold text-tx-title">Colors</Label>
        <div className="space-y-2 sm:space-y-3">
          {colors.map((color) => (
            <div key={color} className="flex items-center space-x-3">
              <Checkbox
                id={color}
                checked={selectedColors.includes(color)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedColors([...selectedColors, color])
                  } else {
                    setSelectedColors(selectedColors.filter((c) => c !== color))
                  }
                }}
              />
              <Label
                htmlFor={color}
                className="text-sm font-normal cursor-pointer hover:text-primary transition-colors"
              >
                {color}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-3 sm:space-y-4">
        <Label className="text-sm sm:text-base font-semibold text-tx-title">Price Range</Label>
        <div className="px-2 space-y-3 sm:space-y-4">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={150000}
            min={0}
            step={1000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-tx-secondary">
            <span className="font-medium">₹{priceRange[0].toLocaleString()}</span>
            <span className="font-medium">₹{priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      <Separator />

      {/* In Stock Only */}
      <div className="flex items-center space-x-3">
        <Checkbox id="inStock" checked={showInStockOnly} onCheckedChange={setShowInStockOnly} />
        <Label htmlFor="inStock" className="text-sm font-normal cursor-pointer hover:text-primary transition-colors">
          Show In Stock Only
        </Label>
      </div>

      {/* Clear Filters */}
      <Button variant="outline" onClick={clearFilters} className="w-full h-10 sm:h-11 text-sm sm:text-base">
        <X className="h-4 w-4 mr-2" />
        Clear All Filters
      </Button>
    </div>
  )

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md hover:scale-[1.02] bg-white overflow-hidden">
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg aspect-[4/3]">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={400}
            height={300}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
                <Zap className="h-3 w-3 mr-1" />
                New
              </Badge>
            )}
            {product.isSale && (
              <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg">
                {product.discount}% OFF
              </Badge>
            )}
            {!product.inStock && (
              <Badge variant="secondary" className="bg-gray-500 text-white">
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="sm" variant="secondary" className="h-9 w-9 p-0 bg-white/90 hover:bg-white shadow-lg">
              <Heart className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" className="h-9 w-9 p-0 bg-white/90 hover:bg-white shadow-lg">
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          {/* Energy Rating */}
          {product.energyRating && (
            <div className="absolute bottom-3 left-3">
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                {product.energyRating}
              </Badge>
            </div>
          )}
        </div>

        <div className="p-3 sm:p-5 space-y-3 sm:space-y-4">
          {/* Product Info */}
          <div className="space-y-2">
            <h3 className="font-semibold text-tx-title line-clamp-2 text-sm sm:text-base md:text-lg leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-primary font-medium">{product.brand}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-xs text-tx-tertiary">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-tx-tertiary line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-1 overflow-hidden">
            {product.features.slice(0, 2).map((feature, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {feature}
              </Badge>
            ))}
            {product.features.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{product.features.length - 2} more
              </Badge>
            )}
          </div>

          {/* Warranty */}
          <div className="flex items-center gap-2 text-xs text-tx-secondary">
            <Shield className="h-3 w-3" />
            <span>{product.warranty}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              className="flex-1 h-10 sm:h-11 text-sm sm:text-base"
              disabled={!product.inStock}
              variant={product.inStock ? "default" : "secondary"}
            >
              <ShoppingCart className="h-4 w-4 mr-2 flex-shrink-0" />
              <span className="truncate">{product.inStock ? "Add to Cart" : "Out of Stock"}</span>
            </Button>
            <Button variant="outline" size="sm" className="h-10 sm:h-11 px-3 flex-shrink-0">
              <Phone className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-bk-subtle to-bk-muted">
      {/* Enhanced Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <div className="flex flex-col space-y-4 max-w-full">
            {/* Title Section */}
            <div className="text-center sm:text-left max-w-full">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-tx-title truncate">Our Products</h1>
              <p className="text-tx-secondary mt-1 text-sm sm:text-base line-clamp-2">
                Complete Cooling Solutions — Repair, Sales & Service You Can Trust
              </p>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between w-full">
              {/* Mobile Filter Button */}
              <div className="sm:hidden w-full">
                <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full h-12 text-base">
                      <SlidersHorizontal className="h-5 w-5 mr-2" />
                      Filters ({filteredProducts.length} products)
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[90%] sm:w-80 p-0 overflow-hidden">
                    <SheetHeader className="p-6 pb-4 border-b">
                      <SheetTitle className="text-xl">Filter Products</SheetTitle>
                      <SheetDescription>Find exactly what you're looking for</SheetDescription>
                    </SheetHeader>
                    <div className="px-6 py-6 overflow-y-auto h-[calc(100vh-120px)]">
                      <FilterSection />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Desktop Controls */}
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center w-full">
                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-48 h-11 text-base">
                    <ArrowUpDown className="h-4 w-4 mr-2 flex-shrink-0" />
                    <SelectValue placeholder="Sort by" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                  </SelectContent>
                </Select>

                {/* View Mode */}
                <div className="flex border rounded-lg bg-white">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none h-11 px-4"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none h-11 px-4"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <div className="flex gap-6">
          {/* Desktop Filters */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <Card className="sticky top-6 shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-tx-title">Filters</h2>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {filteredProducts.length} products
                  </Badge>
                </div>
                <FilterSection />
              </CardContent>
            </Card>
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Active Filters */}
            {(selectedCategories.length > 0 ||
              selectedBrands.length > 0 ||
              selectedColors.length > 0 ||
              showInStockOnly) && (
              <div className="mb-6 p-4 bg-white rounded-xl border-0 shadow-md overflow-x-auto">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-tx-title">Active Filters</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-tx-secondary hover:text-primary"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear All
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 min-w-max pb-1">
                  {selectedCategories.map((category) => (
                    <Badge
                      key={category}
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100 hover:text-red-700 transition-colors"
                      onClick={() => setSelectedCategories(selectedCategories.filter((c) => c !== category))}
                    >
                      {category} <X className="h-3 w-3 ml-1" />
                    </Badge>
                  ))}
                  {selectedBrands.map((brand) => (
                    <Badge
                      key={brand}
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100 hover:text-red-700 transition-colors"
                      onClick={() => setSelectedBrands(selectedBrands.filter((b) => b !== brand))}
                    >
                      {brand} <X className="h-3 w-3 ml-1" />
                    </Badge>
                  ))}
                  {selectedColors.map((color) => (
                    <Badge
                      key={color}
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100 hover:text-red-700 transition-colors"
                      onClick={() => setSelectedColors(selectedColors.filter((c) => c !== color))}
                    >
                      {color} <X className="h-3 w-3 ml-1" />
                    </Badge>
                  ))}
                  {showInStockOnly && (
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-red-100 hover:text-red-700 transition-colors"
                      onClick={() => setShowInStockOnly(false)}
                    >
                      In Stock Only <X className="h-3 w-3 ml-1" />
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div
                className={`grid gap-4 sm:gap-6 ${
                  viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 sm:py-16 bg-white rounded-xl shadow-md px-4">
                <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">🔍</div>
                <h3 className="text-xl sm:text-2xl font-bold text-tx-title mb-2 sm:mb-3">No products found</h3>
                <p className="text-tx-secondary mb-4 sm:mb-6 max-w-md mx-auto text-sm sm:text-base">
                  We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
                </p>
                <Button onClick={clearFilters} size="lg" className="h-10 sm:h-12 px-6 sm:px-8 text-sm sm:text-base">
                  <X className="h-4 w-4 mr-2" />
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 text-center py-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-tx-title">Free Delivery</h4>
              <p className="text-sm text-tx-secondary">On orders above ₹25,000</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-tx-title">Warranty Protection</h4>
              <p className="text-sm text-tx-secondary">Comprehensive coverage</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-tx-title">24/7 Support</h4>
              <p className="text-sm text-tx-secondary">Expert technical assistance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
