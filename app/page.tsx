import Link from "next/link";
import { Post } from "@/types";

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data: Post[] = await res.json();
  // فقط ۵ پست اول را برمی‌گردانیم
  return data.slice(0, 5);
}

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <main style={{ padding: "20px", fontFamily: "tahoma" }}>
      <h1>وبلاگ ساده</h1>
      <hr />
      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: "20px" }}>
            {/* کلیک روی عنوان به صفحه جزئیات منتقل می‌شود */}
            <Link href={`/posts/${post.id}`} style={{ fontSize: "1.2rem", color: "blue", fontWeight: "bold" }}>
              {post.title}
            </Link>
            <p>{post.body.substring(0, 100)}...</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
