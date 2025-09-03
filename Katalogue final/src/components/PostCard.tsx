'use client';

import { useState } from 'react';
import type { Post as PostType, Society } from '@/lib/data';
import { societies } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Heart, Share2, MapPin, FileText } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface PostCardProps {
  post: PostType;
}

export function PostCard({ post }: PostCardProps) {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const { toast } = useToast();

  const society = societies.find(s => s.id === post.societyId);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/student/${post.societyId}#post-${post.id}`);
    toast({
        title: "Link Copied!",
        description: "Post link copied to your clipboard.",
    })
  };

  const renderLink = () => {
    if (!post.link) return null;

    const isGoogleMap = post.link.includes('maps.google.com') || post.link.includes('goo.gl/maps');
    const isGoogleForm = post.link.includes('forms.gle');

    if (isGoogleMap) {
      return (
        <Button asChild variant="outline" className="mt-4">
          <a href={post.link} target="_blank" rel="noopener noreferrer">
            <MapPin className="mr-2 h-4 w-4" />
            View Event Location
          </a>
        </Button>
      );
    }

    if (isGoogleForm) {
      return (
        <Button asChild variant="default" className="mt-4 bg-accent hover:bg-accent/90">
          <a href={post.link} target="_blank" rel="noopener noreferrer">
            <FileText className="mr-2 h-4 w-4" />
            Register Now
          </a>
        </Button>
      );
    }

    return (
        <Button asChild variant="link" className="mt-4 p-0 h-auto">
          <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            {post.link}
          </a>
        </Button>
      );
  };

  return (
    <Card id={`post-${post.id}`} className="w-full break-inside-avoid-column mb-6 shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar>
            {society && <society.Icon className="h-6 w-6 text-primary" />}
          <AvatarFallback>{post.societyName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-lg font-bold">{post.societyName}</CardTitle>
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap">{post.content}</p>
        {renderLink()}
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleLike} className="flex items-center gap-2">
                <Heart className={cn('h-5 w-5', isLiked ? 'text-red-500 fill-current' : 'text-foreground')} />
                <span className="font-medium">{likes}</span>
            </Button>
        </div>
        <Button variant="ghost" size="sm" onClick={handleShare} className="flex items-center gap-2">
          <Share2 className="h-5 w-5" />
          <span>Share</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
