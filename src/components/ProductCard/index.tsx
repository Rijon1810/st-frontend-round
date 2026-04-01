import type { Product } from "../../types/product";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const formattedPrice = new Intl.NumberFormat("en-BD").format(product.price);
  const priceLabel = `Price ${formattedPrice} Bangladeshi taka`;
  const cleanDescription = product.description.replace(/\s+/g, ' ').trim();
  return (
    <article className="flex flex-col cursor-pointer w-full font-display group">
      <div className="bg-surface-muted rounded-[8px] overflow-hidden w-full aspect-[209.6/210]">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover block transition-transform duration-300 ease-in-out group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>

      <div className="flex flex-col w-full min-w-0 px-2 pt-[10px]">
        <p className="text-[14px] font-normal leading-5 text-dark-700">
          {product.name}
        </p>
        <h3
          className="text-[16px] font-[525] leading-[22px] text-dark-900 mb-2 [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden text-ellipsis"
        >
          {cleanDescription}
        </h3>
        <p
          className="flex items-baseline gap-[3px] text-[20px] leading-[22px] font-[475] tracking-[-0.01em] text-[color:var(--primary-500)]"
          aria-label={priceLabel}
        >
          <span className="text-[20px] leading-[22px] text-[color:var(--primary-500)]" aria-hidden="true">৳</span>
          {formattedPrice}
        </p>
      </div>
    </article>
  );
}
