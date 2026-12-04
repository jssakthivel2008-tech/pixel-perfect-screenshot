import { createContext, useContext, useState, type ReactNode } from "react";
import {
  corpus,
  sampleProduct,
  type Clause,
  type Product,
  type Amendment,
} from "@/lib/legal-engine";
const WorkspaceContext = createContext<{
  clauses: Clause[];
  setClauses: React.Dispatch<React.SetStateAction<Clause[]>>;
  product: Product;
  setProduct: React.Dispatch<React.SetStateAction<Product>>;
  hasRun: boolean;
  setHasRun: React.Dispatch<React.SetStateAction<boolean>>;
  amendment: Amendment | null;
  setAmendment: React.Dispatch<React.SetStateAction<Amendment | null>>;
} | null>(null);
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [clauses, setClauses] = useState(corpus);
  const [product, setProduct] = useState(sampleProduct);
  const [hasRun, setHasRun] = useState(false);
  const [amendment, setAmendment] = useState<Amendment | null>(null);
  return (
    <WorkspaceContext.Provider
      value={{
        clauses,
        setClauses,
        product,
        setProduct,
        hasRun,
        setHasRun,
        amendment,
        setAmendment,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}
export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("Workspace provider is required");
  return value;
}
