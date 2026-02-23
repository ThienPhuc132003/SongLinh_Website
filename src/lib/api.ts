import type {
  Solution,
  Product,
  ProductCategory,
  Project,
  Post,
  GalleryAlbum,
  GalleryImage,
  Partner,
  ContactForm,
  PaginatedResponse,
} from "@/types";

const API_URL = import.meta.env.VITE_API_URL;

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const errorBody = await res.text().catch(() => "");
    throw new Error(
      `API Error ${res.status}: ${res.statusText}${errorBody ? ` — ${errorBody}` : ""}`,
    );
  }

  const json = await res.json();
  return json.data;
}

export const api = {
  solutions: {
    list: () => fetchApi<Solution[]>("/solutions"),
    get: (slug: string) => fetchApi<Solution>(`/solutions/${slug}`),
  },
  products: {
    list: (category?: string) =>
      fetchApi<Product[]>(
        `/products${category ? `?category=${category}` : ""}`,
      ),
    get: (slug: string) => fetchApi<Product>(`/products/${slug}`),
    categories: () => fetchApi<ProductCategory[]>("/product-categories"),
  },
  projects: {
    list: (page = 1) =>
      fetchApi<PaginatedResponse<Project>>(`/projects?page=${page}`),
    get: (slug: string) => fetchApi<Project>(`/projects/${slug}`),
  },
  posts: {
    list: (page = 1) =>
      fetchApi<PaginatedResponse<Post>>(`/posts?page=${page}`),
    get: (slug: string) => fetchApi<Post>(`/posts/${slug}`),
  },
  gallery: {
    albums: () => fetchApi<GalleryAlbum[]>("/gallery"),
    images: (slug: string) => fetchApi<GalleryImage[]>(`/gallery/${slug}`),
  },
  partners: () => fetchApi<Partner[]>("/partners"),
  contact: (data: ContactForm) =>
    fetchApi<void>("/contact", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
