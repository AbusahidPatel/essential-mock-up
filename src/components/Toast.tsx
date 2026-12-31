import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toastMessage, dismissToast, navigate, route } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md bg-light-primary text-light-on-primary border border-light-primary-container rounded-sm px-4 py-3 shadow-lg flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <Check className="w-4 h-4 shrink-0 text-light-on-primary-container" strokeWidth={2} />
        <span className="font-body text-body-md truncate">{toastMessage}</span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {route.page !== 'bag' && route.page !== 'checkout' && (
          <button
            type="button"
            onClick={() => {
              dismissToast();
              navigate({ page: 'bag' });
            }}
            className="font-label text-label-sm uppercase underline underline-offset-4 text-light-on-primary-container hover:text-light-on-primary whitespace-nowrap"
          >
            View Bag
          </button>
        )}
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="p-1 text-light-on-primary-container hover:text-light-on-primary"
        >
          <X className="w-4 h-4" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
