import Image from 'next/image';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function AboutSection() {
  const profilePic = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <section id="about" className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
          About Me
        </h2>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-3 md:gap-12">
          <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full md:h-60 md:w-60">
            {profilePic && (
              <Image
                src={profilePic.imageUrl}
                alt="Profile Picture"
                fill
                className="object-cover"
                data-ai-hint={profilePic.imageHint}
              />
            )}
          </div>
          <div className="space-y-4 text-center md:col-span-2 md:text-left">
            <p className="text-muted-foreground">
              I am a dedicated and results-driven Full-Stack Developer with a passion for building beautiful, functional, and user-centric web applications. With a strong foundation in both front-end and back-end technologies, I enjoy tackling complex problems and bringing creative ideas to life. My journey in tech is fueled by continuous learning and a desire to make a meaningful impact.
            </p>
            <p className="text-muted-foreground">
              When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying a good cup of coffee.
            </p>
            <Link 
              href="/resume.pdf" 
              target="_blank"
              className={cn(buttonVariants({ variant: "outline" }), 'mt-4')}
            >
              Download Resume
              <Download className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-center md:text-left">My Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-3 rounded-lg bg-secondary p-3">
                    <skill.icon className="h-6 w-6 text-primary" />
                    <span className="font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
