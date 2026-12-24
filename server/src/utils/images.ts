// Build a consistently sized Unsplash image URL from a photo identifier.
export const photo = (id: string) =>
     `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;
