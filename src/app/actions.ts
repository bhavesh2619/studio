"use server";

import { z } from "zod";
import { initializeFirebase } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export type ContactFormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
} | {
    message: string;
    fields?: undefined;
    issues?: undefined;
}

export async function submitContactForm(
  prevState: ContactFormState,
  data: FormData
): Promise<ContactFormState> {
  const formData = Object.fromEntries(data);
  const parsed = contactFormSchema.safeParse(formData);

  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const key of Object.keys(formData)) {
        fields[key] = formData[key].toString();
    }
    return {
      message: "Invalid form data.",
      fields,
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }
  
  try {
    const { firestore } = initializeFirebase();
    const contactMessagesCollection = collection(firestore, 'contact_messages');
    
    await addDoc(contactMessagesCollection, {
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
      sentAt: serverTimestamp(),
    });

  } catch (error) {
    console.error("Error saving contact message:", error);
    return {
      message: "There was an error saving your message. Please try again.",
      fields: parsed.data,
    }
  }


  return { message: "Thanks for your message! I'll get back to you soon." };
}
