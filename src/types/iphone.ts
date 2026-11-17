export type IPhoneCondition = 'Nuevo' | 'Usado';

export type IPhoneAvailability = 'Disponible' | 'Reservado';

export type IPhoneGeneration = 'iPhone 16' | 'iPhone 15' | 'iPhone 14' | 'iPhone 13';

export type IPhoneStorage = '128 GB' | '256 GB' | '512 GB';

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
