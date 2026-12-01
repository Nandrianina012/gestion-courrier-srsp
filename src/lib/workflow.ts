export type RoleDivision =
  | "DIVISION_SOLDE"
  | "DIVISION_VISA"
  | "DIVISION_PENSIONS"
  | "DIVISION_SECOURS";

export const ACTIONS_DIVISION: Record<RoleDivision, string> = {
  DIVISION_SOLDE: "Mandater",
  DIVISION_VISA: "Viser",
  DIVISION_PENSIONS: "Liquider",
  DIVISION_SECOURS: "Mandater",
};

export const STATUTS_DIVISION: Record<RoleDivision, string> = {
  DIVISION_SOLDE: "Mandaté",
  DIVISION_VISA: "Visé",
  DIVISION_PENSIONS: "Liquidé",
  DIVISION_SECOURS: "Mandaté",
};

export const STATUTS_FILTRES_DIVISION: Record<RoleDivision, readonly string[]> = {
  DIVISION_SOLDE: ["tous", "En attente", "Mandaté", "Rejeté", "Remis"],
  DIVISION_VISA: ["tous", "En attente", "Visé", "Rejeté", "Remis"],
  DIVISION_PENSIONS: ["tous", "En attente", "Liquidé", "Rejeté", "Remis"],
  DIVISION_SECOURS: ["tous", "En attente", "Mandaté", "Rejeté", "Remis"],
};

export function estRoleDivision(role: string): role is RoleDivision {
  return role in ACTIONS_DIVISION;
}

export function libelleActionDivision(role: string) {
  return estRoleDivision(role) ? ACTIONS_DIVISION[role] : "Viser";
}

export function statutDecisionDivision(role: string) {
  return estRoleDivision(role) ? STATUTS_DIVISION[role] : "Visé";
}

export function normaliserStatutAffichage(statut: string | null | undefined) {
  if (!statut) return "—";
  if (statut === "Validé") return "Visé";
  return statut;
}

export function statutsFiltresDivision(role: string): readonly string[] {
  return estRoleDivision(role)
    ? STATUTS_FILTRES_DIVISION[role]
    : ["tous", "En attente", "Rejeté", "Remis"];
}
