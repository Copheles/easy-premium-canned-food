export type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

export const BLOG_POSTS: BlogPost[] = [
  { id: 1, title: "Easy Canned Food: A Convenient Choice for Busy Lives", excerpt: "Discover how our canned products make meal prep simple without sacrificing quality or taste.", date: "2024-02-15", category: "Tips" },
  { id: 2, title: "The Art of Traditional Canned Curries", excerpt: "Learn about our process of preserving authentic flavors in every can.", date: "2024-02-10", category: "Behind the scenes" },
  { id: 3, title: "5 Ways to Enjoy Our Canned Legumes", excerpt: "From salads to stews—versatile recipes using our legume range.", date: "2024-02-05", category: "Recipes" },
  { id: 4, title: "Quality Ingredients, Every Can", excerpt: "We source the best ingredients to bring you premium canned food.", date: "2024-01-28", category: "Quality" },
  { id: 5, title: "No Fire Needed: Perfect for Any Occasion", excerpt: "Whether at home, camping, or traveling—Easy dishes are ready when you are.", date: "2024-01-20", category: "Lifestyle" },
];

export function getBlogPostById(id: number): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.id === id);
}
