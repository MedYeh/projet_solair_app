
import { GoogleGenAI } from "@google/genai";
import { CostItem, FinancingSource } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This will be handled by the environment, but as a safeguard.
  console.warn("API key for Gemini not found. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const analyzeBudgetWithGemini = async (
    costItems: CostItem[],
    financingSources: FinancingSource[],
    totalProjectCost: number,
    projectSizeMW: number
): Promise<string> => {
    
    const formattedCosts = costItems.map(item => 
        `- ${item.name}: ${item.value.toFixed(1)}%`
    ).join('\n');

    const formattedFinancing = financingSources.map(source => 
        `- ${source.name}: ${source.percentage.toFixed(1)}%`
    ).join('\n');
    
    // Hardcoded OPEX and Production data from user's documents
    const annualProductionMWh = 2407;
    const annualMaintenanceCost = 248000;
    const annualSecurityCost = 83267;
    const totalOpex = annualMaintenanceCost + annualSecurityCost;

    const prompt = `
        En tant qu'analyste financier expert en projets d'énergie renouvelable pour la société "Shams Power", réalisez une analyse complète du projet de centrale solaire suivant, basé sur les données fournies par les différents responsables de département.
        Fournissez une analyse claire, structurée et concise en français, en utilisant le format Markdown.

        **1. DONNÉES D'INVESTISSEMENT (CAPEX)**
        - **Taille de la centrale :** ${projectSizeMW.toFixed(1)} MWc
        - **Coût Total Estimé (CAPEX) :** ${new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(totalProjectCost)}
        - **Répartition des Coûts :**
        ${formattedCosts}
        - **Structure de Financement :**
        ${formattedFinancing}

        **2. DONNÉES OPÉRATIONNELLES (OPEX) & PRODUCTION**
        - **Production Annuelle Estimée :** ${annualProductionMWh} MWh (basé sur la simulation PVSyst)
        - **Coûts de Maintenance Annuels :** ${new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(annualMaintenanceCost)}
        - **Coûts de Sécurité & Environnement Annuels :** ${new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(annualSecurityCost)}
        - **Total OPEX Annuel:** ${new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(totalOpex)}

        ---

        **Votre Tâche :**
        Analysez la viabilité globale du projet en vous basant sur TOUTES les données ci-dessus.

        1.  **Analyse du CAPEX et Financement :** Évaluez brièvement la répartition des coûts et la structure de financement. Sont-elles réalistes pour un projet de cette envergure au Maroc ?
        2.  **Analyse de l'OPEX :** Commentez les coûts opérationnels. Sont-ils dans la norme pour une centrale de ${projectSizeMW.toFixed(1)} MW ?
        3.  **Analyse de Rentabilité (Estimation) :**
            *   Estimez le revenu annuel brut, en supposant un prix de vente de l'électricité de **0.85 MAD par kWh**. (Production MWh * 1000 * 0.85)
            *   Calculez le bénéfice opérationnel brut annuel (Revenu Annuel - OPEX Annuel Total).
            *   Calculez un **Retour sur Investissement (ROI) simple** (Bénéfice Opérationnel Annuel / Coût Total CAPEX) en pourcentage.
            *   Estimez la **période de recouvrement simple** (Coût Total CAPEX / Bénéfice Opérationnel Annuel) en années.
        4.  **Risques Potentiels et Recommandations :** Identifiez 2 risques majeurs (techniques, financiers, ou opérationnels) et proposez des recommandations concises.

        **Format de la Réponse (Utilisez ce template exact):**
        ### Analyse Complète du Projet Solaire "Oulmess"

        #### 1. Investissement (CAPEX) et Financement
        *(Votre analyse ici...)*

        #### 2. Coûts Opérationnels (OPEX)
        *(Votre analyse ici...)*

        #### 3. Potentiel de Rentabilité
        *   **Revenu Annuel Estimé:** *(Votre calcul ici, en MAD)*
        *   **Bénéfice Opérationnel Brut:** *(Votre calcul ici, en MAD)*
        *   **ROI Simple Estimé:** *(Votre calcul ici, en %)*
        *   **Période de Recouvrement Simple:** *(Votre calcul ici, en années)*

        #### 4. Risques et Recommandations
        *   **Risque 1:** *(Description du risque)*
            *   **Recommandation:** *(Votre suggestion)*
        *   **Risque 2:** *(Description du risque)*
            *   **Recommandation:** *(Votre suggestion)*

        **Conclusion:** *(Une phrase de conclusion sur la viabilité globale et l'attractivité du projet.)*
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Impossible d'obtenir une analyse de Gemini. L'API a peut-être échoué.");
    }
};
