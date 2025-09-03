'use client';

import type { Post } from '@/lib/data';
import { initialPosts } from '@/lib/data';
import React, { createContext, useContext, useState, ReactNode } from 'react';

type PostContextType = {
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'likes' | 'timestamp'>) => void;
};

const PostContext = createContext<PostContextType | undefined>(undefined);

export const PostProvider = ({ children }: { children: ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const addPost = (postData: Omit<Post, 'id' | 'likes' | 'timestamp'>) => {
    const newPost: Post = {
      ...postData,
      id: Date.now(),
      likes: 0,
      timestamp: new Date().toISOString(),
    };
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  return (
    <PostContext.Provider value={{ posts, addPost }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
};
