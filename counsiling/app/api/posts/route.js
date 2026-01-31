import { db } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function GET() {
  const client = await db.connect();
  const posts = await client.sql`
    SELECT p.*, 
    (SELECT json_agg(s) FROM suggestions s WHERE s.post_id = p.id) as suggestions
    FROM posts p ORDER BY created_at DESC;
  `;
  return NextResponse.json(posts.rows);
}

export async function POST(request) {
  const { nickname, content, allow_public } = await request.json();
  const client = await db.connect();
  await client.sql`
    INSERT INTO posts (nickname, content, allow_public)
    VALUES (${nickname}, ${content}, ${allow_public});
  `;
  return NextResponse.json({ success: true });
}