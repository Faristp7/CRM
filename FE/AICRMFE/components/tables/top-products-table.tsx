const topProducts = [
  { name: "iPhone 15 Pro Max", popularity: 85, sales: 24, growth: 12 },
  { name: "Samsung Galaxy S24 Ultra", popularity: 72, sales: 18, growth: -5 },
  { name: "AirPods Pro Gen 2", popularity: 65, sales: 42, growth: 28 },
  { name: "MacBook Air M3", popularity: 58, sales: 12, growth: 8 },
  { name: "Google Pixel 8 Pro", popularity: 45, sales: 10, growth: 2 },
];

export function TopProductsTable() {
  return (
    <div className="glass-card p-6 rounded-[2rem]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold">Top Products</h3>
        <button className="text-xs font-medium text-primary hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-6">
        {topProducts.map((product, idx) => (
          <div key={product.name} className="flex items-center gap-4">
            <div className="w-8 text-sm font-medium text-muted-foreground">
              #{idx + 1}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">{product.name}</p>
              <div className="mt-1.5 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-1000"
                  style={{ width: `${product.popularity}%` }}
                />
              </div>
            </div>
            <div className="text-right w-20">
              <p className="text-sm font-bold">{product.sales}%</p>
              <p
                className={`text-[10px] ${
                  product.growth >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {product.growth >= 0 ? "+" : ""}
                {product.growth}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
