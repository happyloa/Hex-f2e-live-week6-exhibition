import { favoriteStoragePrefix } from "~/composables/useFavorites";
import { cartStorageKey } from "~/composables/useTicketCart";

/** Restores the cart, account and favorites after mount and follows changes from other tabs. */
export function useStoredState() {
  const { restore, restoreCart } = useTicketCart();
  const { restore: restoreAccount } = useDemoAccount();
  const { restore: restoreFavorites } = useFavorites();

  function syncLocalStorage(event: StorageEvent) {
    if (event.key === null || event.key === cartStorageKey) restoreCart();
    if (event.key === null || event.key.startsWith(favoriteStoragePrefix))
      restoreFavorites();
  }

  onMounted(() => {
    restore();
    restoreAccount();
    restoreFavorites();
    window.addEventListener("storage", syncLocalStorage);
  });
  onBeforeUnmount(() =>
    window.removeEventListener("storage", syncLocalStorage),
  );
}
