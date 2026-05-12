export const useRouter = () => ({
  push: () => {},
  back: () => {},
  replace: () => {},
  prefetch: () => {},
});

export const usePathname = () => "/";
export const useSearchParams = () => new URLSearchParams();
