import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function findUserByEmail(email: string) {
  return prisma.users.findUnique({ where: { email } });
}

export async function findUserById(id: string) {
  return prisma.users.findUnique({ where: { id } });
}

export async function findPostById(id: string) {
  return prisma.post.findUnique({
    where: { id },
    include: { author: true },
  });
}

export async function getPostsByAuthor(authorId: string) {
  return prisma.post.findMany({
    where: { authorId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getCommentsByPost(postId: string) {
  return prisma.comment.findMany({
    where: { postId },
    include: { author: true },
    orderBy: { createdAt: 'asc' },
  });
}

export async function createUser(data: {
  username: string;
  email: string;
  password: string;
}) {
  return prisma.users.create({
    data: {
      username: data.username,
      email: data.email,
      password: data.password,
    },
  });
}

export async function createPost(data: {
  title: string;
  content: string;
  authorId: string;
}) {
  return prisma.post.create({
    data: {
      title: data.title,
      content: data.content,
      authorId: data.authorId,
    },
    include: { author: true },
  });
}

export async function createComment(data: {
  content: string;
  postId: string;
  authorId: string;
}) {
  return prisma.comment.create({
    data: {
      content: data.content,
      postId: data.postId,
      authorId: data.authorId,
    },
    include: { 
      author: true,
      post: true 
    },
  });
}

export async function getAllPosts() {
  return prisma.post.findMany({
    include: { 
      author: true,
      comments: {
        include: { author: true }
      }
    },
    orderBy: { createdAt: 'desc' },
  });
}