'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, X, Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFirestore } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

type ChatMessage = {
  role: 'user' | 'bot';
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'bot',
      content: "Hello! I'm a bot. Leave a message and I'll make sure it gets delivered.",
    },
  ]);
  const [input, setInput] = useState('');
  const firestore = useFirestore();

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Save to Firestore
    if (firestore) {
      const messagesCollection = collection(firestore, 'chat_messages');
      addDocumentNonBlocking(messagesCollection, {
        message: input,
        receivedAt: serverTimestamp(),
      });
    }

    // Simulate bot response
    setTimeout(() => {
      const botMessage: ChatMessage = {
        role: 'bot',
        content: 'Thanks for your message! It has been sent.',
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  return (
    <>
      <div className={cn("fixed bottom-4 right-4 z-50", isOpen ? 'hidden' : 'block')}>
        <Button size="icon" className="rounded-full w-14 h-14 bg-accent hover:bg-accent/90" onClick={() => setIsOpen(true)}>
          <MessageCircle className="h-6 w-6 text-accent-foreground" />
          <span className="sr-only">Open Chat</span>
        </Button>
      </div>

      <Card className={cn("fixed bottom-4 right-4 z-50 w-full max-w-sm", isOpen ? 'flex flex-col' : 'hidden')} style={{height: 'min(75vh, 600px)'}}>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <Bot className="h-8 w-8 text-primary" />
            <div>
              <CardTitle>Chat with Me</CardTitle>
              <CardDescription>I&apos;ll relay your message.</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <X className="h-4 w-4" />
            <span className="sr-only">Close chat</span>
          </Button>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
            <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
                <div className="space-y-4">
                    {messages.map((message, index) => (
                    <div
                        key={index}
                        className={cn(
                        'flex items-start gap-3',
                        message.role === 'user' ? 'justify-end' : ''
                        )}
                    >
                        {message.role === 'bot' && (
                        <div className="bg-muted rounded-full p-2">
                            <Bot className="h-5 w-5 text-muted-foreground" />
                        </div>
                        )}
                        <div
                        className={cn(
                            'rounded-lg px-4 py-2 text-sm max-w-[80%]',
                            message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        )}
                        >
                        {message.content}
                        </div>
                        {message.role === 'user' && (
                        <div className="bg-muted rounded-full p-2">
                            <User className="h-5 w-5 text-muted-foreground" />
                        </div>
                        )}
                    </div>
                    ))}
                </div>
            </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t">
          <div className="flex w-full items-center gap-2">
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button size="icon" onClick={handleSend} disabled={!input.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </CardFooter>
      </Card>
    </>
  );
}
