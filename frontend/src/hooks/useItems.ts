import { useEffect, useState } from "react";
import { getItems, searchItems,getItemsInCategory } from "../services/itemsService";
import type { Item } from "../types/item";

export function useItems(search: string, selectedCategoryId:number | null) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadItems() {
      try {
        setLoading(true);
        setError(null);

        const data = search.trim().length !== 0
          ? await searchItems(search)
          : (selectedCategoryId !== null ? await getItemsInCategory(selectedCategoryId) : await getItems());

        if (!cancelled) {
          setItems(data);
        }


      } catch (error) {
        if (!cancelled) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load items",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadItems();

    return () => {
      cancelled = true;
    };
  }, [search, selectedCategoryId]);

  return {
    items,
    loading,
    error,
  };
}
