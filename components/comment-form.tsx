"use client";
import React, { useState } from "react";
import { Textarea } from "./ui/textarea";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Loader2, Send } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Card, CardContent } from "./ui/card";

const CommentForm = () => {
  const { data: sesion } = useSession();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSybmitting] = useState(false);
  const route = useRouter();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!content.trim()) return;

    setIsSybmitting(true);
    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (response.ok) {
        setContent("");
        route.refresh();
      }
    } catch (error) {
      console.error("Failed to submit comments:", error);
    } finally {
      setIsSybmitting(false);
    }
  };

  return (
    <>
      {sesion?.user ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write your comment..."
            rows={3}
          />
          <Button
            type="submit"
            disabled={isSubmitting || !content.trim()}
            className="self-end"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Send className="w-4 h-4 mr-2" />
            )}
            {isSubmitting ? "Posting..." : "Post Comment"}
          </Button>
        </form>
      ) : (
        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <p className="text-muted-foreground text-center">
              Please sign in with GitHub to leave a comment.
            </p>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default CommentForm;
