import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertQuoteRequest } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateQuote() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertQuoteRequest) => {
      // Manual zod validation on client before send if needed, 
      // but react-hook-form + zod resolver handles this in the UI layer usually.
      
      const res = await fetch(api.quotes.create.path, {
        method: api.quotes.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.quotes.create.responses[400].parse(await res.json());
          throw new Error(error.message || "Validation failed");
        }
        throw new Error('Failed to submit quote request');
      }

      return api.quotes.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Quote Request Sent!",
        description: "We've received your details and will be in touch shortly.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
