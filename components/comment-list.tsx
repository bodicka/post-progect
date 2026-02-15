import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface CommentProps {
  id: string;
  content: string;
  createAt: Date;
  user: {
    name: string | null;
    image: string | null;
  };
}

const CommentList = ({ comments }: { comments: CommentProps[] }) => {
  return (
    <div className="flex flex-col gap-4">
      {comments.length === 0 && (
        <p className="text-muted-foreground text-center py-8">
          No comments yet. Be the first to leave one!
        </p>
      )}
      {comments.map((comment) => (
        <Card key={comment.id}>
          <CardContent>
            <div className="flex items-center gap-2 mb-2">
              <Avatar className="w-6 h-6">
                <AvatarImage
                  src={comment.user.image || ""}
                  alt={comment.user?.name || "User"}
                />
                <AvatarFallback>{comment.user.name?.[0] || "U"}</AvatarFallback>
              </Avatar>
              <span className="font-medium text-sm">
                {comment.user.name || "Anonymous"}
              </span>
              <span className="text-muted-foreground text-xs">
                {new Date(comment.createAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm">{comment.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default CommentList;
