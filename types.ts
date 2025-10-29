
export interface CostItem {
    id: string;
    name: string;
    description: string;
    value: number; // Represents absolute cost in MAD
}

export interface FinancingSource {
    id: string;
    name: string;
    percentage: number;
    color: string;
}
