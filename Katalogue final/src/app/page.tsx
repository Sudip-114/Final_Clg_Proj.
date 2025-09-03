'use client';

import { usePosts } from '@/context/PostContext';
import { societies } from '@/lib/data';
import { notFound } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader';
import { PostCard } from '@/components/PostCard';
import { CreatePostForm } from './CreatePostForm';
import { Separator } from '@/components/ui/separator';

export default function SocietyDashboard({ params }: { params: { societyId: string } }) {
  const { posts } = usePosts();
  const society = societies.find(s => s.id === params.societyId);

  if (!society) {
    notFound();
  }

  const societyPosts = posts
    .filter(p => p.societyId === params.societyId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title={`${society.name} Dashboard`} />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <CreatePostForm society={society} />
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-headline text-2xl font-bold mb-4">Your Posts</h2>
            <Separator className="mb-6" />
            {societyPosts.length > 0 ? (
              <div className="space-y-6">
                {societyPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-card rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground text-lg">You haven't created any posts yet.</p>
                <p className="text-muted-foreground mt-2">Use the form on the left to get started!</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
