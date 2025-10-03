import { notFound } from 'next/navigation';
import Image from 'next/image';
import { posts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find((p) => p.id === post.imageId);

  return (
    <article className="space-y-8">
      <div className="space-y-4">
        <Button variant="ghost" asChild className="-ml-4">
            <Link href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to blog
            </Link>
        </Button>
        <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>By {post.author}</span>
          <span>•</span>
          <time dateTime={post.date}>
            {format(new Date(post.date), 'MMMM d, yyyy')}
          </time>
        </div>
      </div>
      
      <div className="relative h-60 w-full overflow-hidden rounded-lg md:h-96">
        {postImage && (
          <Image
            src={postImage.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            data-ai-hint={postImage.imageHint}
            priority
          />
        )}
      </div>

      <div className="prose prose-lg mx-auto max-w-none dark:prose-invert prose-p:text-muted-foreground prose-headings:font-headline prose-headings:text-foreground">
        {post.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph.replace(/### (.*)/g, '<h3 class="font-headline text-2xl font-bold mt-8 mb-4">$1</h3>').split('<h3')[0]}</p>
        ))}
      </div>
    </article>
  );
}
