import { Post } from "@/types";
import Link from "next/link";

async function getPostData(id: string): Promise<Post> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

// اضافه کردن await برای params
export default async function PostDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPostData(id);

  return (
    <main style={{ padding: "20px", fontFamily: "tahoma", direction: "rtl" }}>
      <Link href="/" style={{color: 'blue'}}>← بازگشت به لیست</Link>
      <hr style={{margin: '20px 0'}} />
      <article>
        <h1 style={{fontSize: '2rem', marginBottom: '15px'}}>{post.title}</h1>
        <p style={{ lineHeight: "1.8", fontSize: '1.1rem' }}>{post.body}</p>
      </article>
    </main>
  );
}
