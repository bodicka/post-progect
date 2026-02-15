import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import prisma from "@/lib/db";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const BlogPage = async () => {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createAt: "desc" },
  });

  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <Button variant={"ghost"} asChild className="mb-8">
          <Link href={"/"}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mb-8">Blog</h1>
        {posts.length > 0 ? (
          <div>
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
      </div>
    </main>
  );
};

export default BlogPage;
