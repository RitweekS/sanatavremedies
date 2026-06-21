export interface Product {
  id: string;
  name: string;
  genericName: string;
  category: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  dosage: string;
  packaging: string;
  safetyInfo: string[];
  specifications: {
    chemicalClass: string;
    routeOfAdministration: string;
    storage: string;
    regulatoryStatus: string;
  };
  colorTheme: {
    primary: string;
    secondary: string;
    bg: string;
    text: string;
  };
}
import content from "./content.json";

export const products = content.products as Product[];
