import { Category, Product } from "@/types/models";

type ProductsSelectorProps = {
  categories: Category[];
  products: Product[];
  value?: string[];
  onChange: (products: string[]) => void;
};

export function ProductsSelector({
  categories,
  products,
  value = [],
  onChange,
}: ProductsSelectorProps) {
  const groupedProducts = products.reduce<Record<string, Product[]>>(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }

      acc[product.category].push(product);
      return acc;
    },
    {},
  );

  const handleToggle = (productId: string) => {
    const isSelected = value.includes(productId);

    if (isSelected) {
      onChange(value.filter((id) => id !== productId));
    } else {
      onChange([...value, productId]);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {categories.map((category) => {
        const productsInCategory = groupedProducts[category._id] ?? [];

        if (productsInCategory.length === 0) return null;

        return (
          <div key={category._id} className="flex flex-col gap-2">
            <p className="text-sm">{category.name}</p>

            <div className="flex gap-2 flex-wrap">
              {productsInCategory.map((product) => {
                const isActive = value.includes(product._id);

                return (
                  <div
                    key={product._id}
                    onClick={() => handleToggle(product._id)}
                    className={`relative rounded-xl border cursor-pointer transition-colors ${
                      isActive
                        ? "border-primary bg-primary/20"
                        : "border-default bg-content2"
                    }`}
                  >
                    <p className="p-2 text-sm">{product.name}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
