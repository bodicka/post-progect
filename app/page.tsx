import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import prisma from "@/lib/db";
import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createAt: "desc" },
    take: 3,
  });
  return (
    <main className="min-h-screen">
      <section className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Hi, I&apos;m Bogdan</h1>
        <p className="text-muted-foreground text-lg max-w-md mb-6">
          A full-stack developer passionate about build greate web experiences
        </p>
        <div className="flex gap-4">
          <Button asChild>
            <Link href={"/blog"}>Read Blog</Link>
          </Button>
          <Button variant={"outline"} asChild>
            <Link href={"/comments"}>
              <MessageCircle className="w-4 h-4" />
              Contact Me
            </Link>
          </Button>
        </div>
      </section>
      <section className="py-16 px-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p className="text-muted-foreground">
          I specialize in React, Next and TypeScript. With years of experience
          building scalable applications, I love turning ideas into reality.
        </p>
      </section>
      <section className="py-16 px-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Recent Posts</h2>
        {posts.length > 0 ? (
          <div className="flex gap-4 flex-col">
            {posts.map((post) => (
              <Card className="hover:bg-accent transition-colors" key={post.id}>
                <Link href={`/blog/${post.slug}`}>
                  <CardContent className="p-4">
                    <h3 className="font-semibold">{post.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {new Date(post.createAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No posts yet.</p>
        )}
        <Button variant={"link"} asChild className="mt-4 px-0">
          <Link href={"/blog"}>
            View all posts <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </Button>
      </section>
    </main>
  );
}
