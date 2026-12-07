import siteSettings from '../../content/settings/site.json';
import homeContent from '../../content/pages/home.json';
import aboutContent from '../../content/pages/about.json';
import contactContent from '../../content/pages/contact.json';
import legalContent from '../../content/pages/legal.json';
import type { Brand, Category, Product, HomeContent, SiteSettings, SimplePageContent, LegalContent } from './types';

const brandModules = import.meta.glob<Brand>('../../content/brands/*.json', {
  eager: true,
  import: 'default',
});

const categoryModules = import.meta.glob<Category>('../../content/categories/*.json', {
  eager: true,
  import: 'default',
});

const productModules = import.meta.glob<Product>('../../content/products/*.json', {
  eager: true,
  import: 'default',
});

export const site = siteSettings as SiteSettings;

export const home = homeContent as HomeContent;

export const about = aboutContent as SimplePageContent;

export const contact = contactContent as SimplePageContent;

export const legal = legalContent as LegalContent;

export const brands: Brand[] = Object.values(brandModules).sort((a, b) => a.order - b.order);

export const categories: Category[] = Object.values(categoryModules).sort((a, b) => a.order - b.order);

export const products: Product[] = Object.values(productModules).sort((a, b) => a.order - b.order);

export function getBrand(slug: string): Brand | undefined {
  return brands.find((brand) => brand.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getBrandName(slug: string): string {
  return getBrand(slug)?.name ?? slug;
}

export function getCategoryName(slug: string, lang: 'en' | 'es'): string {
  const category = getCategory(slug);
  if (!category) return slug;
  return lang === 'es' ? category.name_es : category.name_en;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function productsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.category === categorySlug);
}

export function relatedProducts(product: Product, count = 4): Product[] {
  return products
    .filter((item) => item.slug !== product.slug)
    .map((item) => ({
      item,
      score: (item.category === product.category ? 2 : 0) + (item.brand === product.brand ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.item.order - b.item.order)
    .slice(0, count)
    .map(({ item }) => item);
}

export function relatedCategories(slug: string, count = 4): Category[] {
  const current = getCategory(slug);
  if (!current) return categories.slice(0, count);
  const sharedBrands = new Set(current.brands);
  return categories
    .filter((category) => category.slug !== slug)
    .map((category) => ({
      category,
      score: category.brands.filter((brand) => sharedBrands.has(brand)).length,
    }))
    .sort((a, b) => b.score - a.score || a.category.order - b.category.order)
    .slice(0, count)
    .map(({ category }) => category);
}
