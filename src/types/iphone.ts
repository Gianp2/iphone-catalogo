export type IPhoneCondition = 'Nuevo' | 'Usado';

export const AVAILABILITY_OPTIONS = ['Disponible', 'Sin stock', 'Por pedido'] as const;
export type IPhoneAvailability = typeof AVAILABILITY_OPTIONS[number];

// Existing stored records may still use the previous availability labels.
export function normalizeAvailability(value: unknown): IPhoneAvailability {
  return value === 'Disponible' || value === 'Por pedido' ? value : 'Sin stock';
}

export type IPhoneGeneration = string;

export type IPhoneStorage = string;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type PriceRangeOption = 'all' | 'under-650' | '650-950' | 'over-950';

export interface IPhoneImage {
  url: string;
  alt: string;
  label: string;
}

export interface IPhoneProduct {
  id: string;
  slug: string;
  model: string;
  generation: IPhoneGeneration;
  storage: IPhoneStorage;
  color: string;
  colorHex: string;
  condition: IPhoneCondition;
  batteryHealth: number;
  priceUSD: number;
  availability: IPhoneAvailability;
  featured: boolean;
  warrantyMonths: number;
  summary: string;
  specs: {
    display: string;
    chip: string;
    camera: string;
    connectivity: string;
    boxContents: string;
    verificationNote: string;
  };
  images: IPhoneImage[];
  isDemo: boolean;
}

export interface CatalogFilterState {
  search: string;
  generation: IPhoneGeneration | 'Todas';
  storage: IPhoneStorage | 'Todas';
  condition: IPhoneCondition | 'Todos';
  availability: IPhoneAvailability | 'Todas';
  priceRange: PriceRangeOption;
  sortBy: SortOption;
  batteryMin: string;
  color: string;
}

/**
 * Contrato preparado para futura integración con Firebase Firestore.
 * Permite reemplazar el origen de datos local por consultas a una colección `iphones`
 * sin modificar los componentes de interfaz.
 */
export interface IPhoneCatalogRepository {
  fetchAll(): Promise<IPhoneProduct[]>;
  fetchFeatured(): Promise<IPhoneProduct[]>;
}
