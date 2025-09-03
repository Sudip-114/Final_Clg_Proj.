'use client';

import { usePosts } from '@/context/PostContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Society } from '@/lib/data';

const formSchema = z.object({
  content: z.string().min(10, { message: 'Post content must be at least 10 characters.' }).max(500, { message: "Content can't exceed 500 characters."}),
  link: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
});

interface CreatePostFormProps {
  society: Society;
}

export function CreatePostForm({ society }: CreatePostFormProps) {
  const { addPost } = usePosts();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: '',
      link: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addPost({
      societyId: society.id,
      societyName: society.name,
      content: values.content,
      link: values.link,
    });
    toast({
      title: 'Post Created!',
      description: 'Your new post is now live for all students to see.',
    });
    form.reset();
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create a New Post</CardTitle>
        <CardDescription>Share an update, event, or link with the students.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Post Content</FormLabel>
                  <FormControl>
                    <Textarea placeholder="What's on your mind? Announce an event, share an update..." {...field} rows={4} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="link"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Optional Link</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Google Form for registration, Google Maps for location" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardContent>
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Posting...' : 'Create Post'}
            </Button>
          </CardContent>
        </form>
      </Form>
    </Card>
  );
}
