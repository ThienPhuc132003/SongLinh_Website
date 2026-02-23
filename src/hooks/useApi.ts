import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

// ===== Solutions =====
export function useSolutions() {
  return useQuery({
    queryKey: ["solutions"],
    queryFn: api.solutions.list,
  });
}

export function useSolution(slug: string) {
  return useQuery({
    queryKey: ["solution", slug],
    queryFn: () => api.solutions.get(slug),
    enabled: !!slug,
  });
}

// ===== Products =====
export function useProductCategories() {
  return useQuery({
    queryKey: ["product-categories"],
    queryFn: api.products.categories,
  });
}

export function useProducts(category?: string) {
  return useQuery({
    queryKey: ["products", category],
    queryFn: () => api.products.list(category),
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: () => api.products.get(slug),
    enabled: !!slug,
  });
}

// ===== Projects =====
export function useProjects(page = 1) {
  return useQuery({
    queryKey: ["projects", page],
    queryFn: () => api.projects.list(page),
  });
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: ["project", slug],
    queryFn: () => api.projects.get(slug),
    enabled: !!slug,
  });
}

// ===== Posts =====
export function usePosts(page = 1) {
  return useQuery({
    queryKey: ["posts", page],
    queryFn: () => api.posts.list(page),
  });
}

export function usePost(slug: string) {
  return useQuery({
    queryKey: ["post", slug],
    queryFn: () => api.posts.get(slug),
    enabled: !!slug,
  });
}

// ===== Gallery =====
export function useGalleryAlbums() {
  return useQuery({
    queryKey: ["gallery-albums"],
    queryFn: api.gallery.albums,
  });
}

export function useGalleryImages(slug: string) {
  return useQuery({
    queryKey: ["gallery-images", slug],
    queryFn: () => api.gallery.images(slug),
    enabled: !!slug,
  });
}

// ===== Partners =====
export function usePartners() {
  return useQuery({
    queryKey: ["partners"],
    queryFn: api.partners,
  });
}
