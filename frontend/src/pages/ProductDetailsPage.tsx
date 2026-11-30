import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Wrench, 
  ArrowLeft, 
  Tag, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Car, 
  Package, 
  ShoppingCart, 
  AlertCircle,
  HelpCircle,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { useProduct, useCompatibleVehicles, useCompatibilityCheck } from '@/features/products/hooks/useProducts';
import useVehicleStore from '@/store/vehicleStore';
import { getErrorMessage } from '@/services/api';
import useCart from '@/features/cart/hooks/useCart';

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const { selectedVehicle } = useVehicleStore();
  const { addItem } = useCart();

  const { data: product, isLoading, isError, error } = useProduct(productId);
  const { data: compatibleVehicles = [], isLoading: loadingVehicles } = useCompatibleVehicles(productId);
  const { data: fitmentCheck, isLoading: checkingFitment } = useCompatibilityCheck(
    productId,
    selectedVehicle?.id
  );

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse max-w-6xl mx-auto py-6">
        <div className="h-4 w-48 bg-slate-800 rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="h-96 bg-slate-800 rounded-xl" />
          <div className="space-y-4">
            <div className="h-6 w-32 bg-slate-800 rounded" />
            <div className="h-8 w-3/4 bg-slate-800 rounded" />
            <div className="h-6 w-24 bg-slate-800 rounded" />
            <div className="h-24 bg-slate-800 rounded" />
            <div className="h-12 bg-slate-800 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="max-w-xl mx-auto my-12 card-automotive text-center py-12 px-6 space-y-4 border-red-500/30">
        <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 mx-auto flex items-center justify-center">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-white">Product Not Found</h2>
        <p className="text-xs text-slate-400">
          {getErrorMessage(error) || 'The automotive spare part you are looking for does not exist or has been retired.'}
        </p>
        <div className="pt-2">
          <Link to="/shop" className="btn-primary text-xs inline-flex items-center gap-2">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  const isOutOfStock = product.stockQuantity <= 0;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
        {product.category && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-white transition-colors">
              {product.category}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-slate-200 truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image Section */}
        <div className="card-automotive p-6 flex items-center justify-center min-h-[380px] bg-slate-950">
          {product.imageUrl && !imgError ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              onError={() => setImgError(true)}
              className="max-h-[340px] max-w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-600 gap-3">
              <Wrench className="w-16 h-16 stroke-[1.5]" />
              <div className="text-center">
                <span className="text-xs uppercase font-mono tracking-widest text-slate-500 font-bold block">
                  ApexAuto Certified
                </span>
                <span className="text-[11px] text-slate-600">No Image Available</span>
              </div>
            </div>
          )}
        </div>

        {/* Product Details & Actions Section */}
        <div className="space-y-6">
          {/* Brand & Category */}
          <div className="flex items-center gap-2">
            {product.brand && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 uppercase tracking-wider bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                <Tag className="w-3 h-3" />
                <span>{product.brand}</span>
              </span>
            )}
            {product.category && (
              <span className="text-xs font-medium text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded border border-slate-700">
                {product.category}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {product.name}
          </h1>

          {/* SKU & OEM Numbers */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
            <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
              SKU: <span className="text-slate-200">{product.sku}</span>
            </span>
            {product.oemPartNumber && (
              <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                OEM Part #: <span className="text-slate-200">{product.oemPartNumber}</span>
              </span>
            )}
          </div>

          {/* Live Fitment Compatibility Status Banner */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="text-[11px] uppercase font-bold tracking-wider text-slate-400 flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-amber-500" />
              <span>Vehicle Fitment Verification</span>
            </div>

            {selectedVehicle ? (
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-slate-200">
                    Selected Vehicle: {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
                  </div>
                  {checkingFitment ? (
                    <div className="text-xs text-slate-400 mt-1">Verifying fitment against database...</div>
                  ) : fitmentCheck?.compatible ? (
                    <div className="badge-fitment-fits mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Guaranteed Fit for this vehicle</span>
                    </div>
                  ) : (
                    <div className="badge-fitment-does-not-fit mt-1">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Does NOT fit this vehicle</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Select your vehicle to confirm guaranteed fitment.
                </span>
                <Link to="/#ymm-selector-section" className="text-xs text-amber-400 hover:underline font-semibold">
                  Select Vehicle
                </Link>
              </div>
            )}
          </div>

          {/* Price & Stock status */}
          <div className="flex items-baseline justify-between pt-2">
            <div>
              <div className="text-xs text-slate-400 uppercase font-semibold">Purchase Price</div>
              <div className="text-3xl font-black text-white">
                ${Number(product.price).toFixed(2)}
              </div>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                isOutOfStock
                  ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                  : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {isOutOfStock ? 'Currently Out of Stock' : `In Stock (${product.stockQuantity} units)`}
            </span>
          </div>

          {/* Quantity & Add to Cart (Ready for Phase 4) */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || isOutOfStock}
                  className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-40"
                >
                  -
                </button>
                <span className="px-3 py-2 text-sm font-bold text-white min-w-[32px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stockQuantity, q + 1))}
                  disabled={quantity >= product.stockQuantity || isOutOfStock}
                  className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-40"
                >
                  +
                </button>
              </div>

              <button
                disabled={isOutOfStock || isAddingToCart}
                className="btn-primary flex-1 py-3 text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                onClick={async () => {
                  if (isOutOfStock || isAddingToCart) return;
                  setIsAddingToCart(true);
                  try {
                    await addItem({ productId, quantity });
                  } finally {
                    setIsAddingToCart(false);
                  }
                }}
              >
                {isAddingToCart ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Adding to Cart...</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
              <span>OEM Spec Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Express Dispatch</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-amber-500 shrink-0" />
              <span>30-Day Free Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Factory Boxed & Sealed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Specifications Tabs / Details */}
      <div className="card-automotive p-6 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-white mb-3">Product Description</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {product.description ||
              `${product.name} engineered to exact OEM specifications. Crafted with premium high-grade materials to guarantee maximum durability, heat resistance, and consistent performance under extreme automotive conditions.`}
          </p>
        </div>

        {/* Technical Specifications */}
        <div className="pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3">
            Specifications & Identifiers
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <dt className="text-slate-500 font-semibold uppercase">SKU</dt>
              <dd className="text-slate-200 font-mono mt-1 font-bold">{product.sku}</dd>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <dt className="text-slate-500 font-semibold uppercase">OEM Part Number</dt>
              <dd className="text-slate-200 font-mono mt-1 font-bold">{product.oemPartNumber || 'N/A'}</dd>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <dt className="text-slate-500 font-semibold uppercase">Manufacturer Brand</dt>
              <dd className="text-slate-200 font-medium mt-1 font-bold">{product.brand || 'ApexAuto OEM'}</dd>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <dt className="text-slate-500 font-semibold uppercase">Category</dt>
              <dd className="text-slate-200 font-medium mt-1">{product.category || 'General'}</dd>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <dt className="text-slate-500 font-semibold uppercase">Stock Quantity</dt>
              <dd className="text-slate-200 font-medium mt-1">{product.stockQuantity} available</dd>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <dt className="text-slate-500 font-semibold uppercase">Warranty</dt>
              <dd className="text-emerald-400 font-medium mt-1">12-Month Manufacturer Warranty</dd>
            </div>
          </dl>
        </div>

        {/* Compatible Vehicles Section */}
        <div className="pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
            <Car className="w-4 h-4 text-amber-500" />
            <span>Compatible Vehicles ({compatibleVehicles.length})</span>
          </h3>

          {loadingVehicles ? (
            <div className="text-xs text-slate-500 py-3">Loading vehicle fitment mappings...</div>
          ) : compatibleVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {compatibleVehicles.map((fitment) => (
                <div
                  key={fitment.id}
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs flex items-center gap-2 text-slate-300"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{fitment.vehicleSummary}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs text-slate-500 py-2">
              No specific vehicle fitments registered yet. Universal or cross-compatible part.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
