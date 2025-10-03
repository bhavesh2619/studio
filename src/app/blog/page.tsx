import Link from 'next/link';
import Image from 'next/image';
import { posts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

export default function BlogPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-2 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          From the Blog
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground md:text-xl">
          Insights, tutorials, and thoughts on web development and technology.
        </p>
      </header>
      
      <div className="space-y-12">
        {posts.map((post) => {
          const postImage = PlaceHolderImages.find((p) => p.id === post.imageId);
          return (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="block group">
              <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="grid md:grid-cols-2">
                  <div className="relative h-60 md:h-full">
                    {postImage && (
                       <Image
                        src={postImage.imageUrl}
                        alt={post.title}
                        fill
                        className="object-cover"
                        data-ai-hint={postImage.imageHint}
                      />
                    )}
                  </div>
                  <div className="flex flex-col p-6">
                    <CardHeader>
                      <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(post.date), 'MMMM d, yyyy')}
                      </p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription>{post.description}</CardDescription>
                    </CardContent>
                    <div className="p-6 pt-0">
                       <Button variant="link" className="p-0 h-auto">
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                       </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
