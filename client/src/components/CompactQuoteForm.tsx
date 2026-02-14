import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertQuoteRequestSchema, type InsertQuoteRequest } from "@shared/schema";
import { useCreateQuote } from "@/hooks/use-quotes";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function CompactQuoteForm() {
  const { mutate, isPending } = useCreateQuote();
  
  const form = useForm<InsertQuoteRequest>({
    resolver: zodResolver(insertQuoteRequestSchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      jobsiteAddress: "",
      projectType: "",
      startDate: "",
      estimatedLength: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertQuoteRequest) => {
    mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100">
      <div className="mb-3 text-center">
        <h3 className="text-lg font-bold text-primary mb-0.5" data-testid="text-compact-quote-title">Request a Free Quote</h3>
        <p className="text-slate-500 text-xs">Fill out the form and we'll get back to you within 24 hours.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Full Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} data-testid="input-compact-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Company Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Coastal Construction LLC" {...field} value={field.value || ''} data-testid="input-compact-company" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Phone Number *</FormLabel>
                  <FormControl>
                    <Input placeholder="(555) 123-4567" {...field} data-testid="input-compact-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Email Address *</FormLabel>
                  <FormControl>
                    <Input placeholder="john@example.com" {...field} data-testid="input-compact-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            <FormField
              control={form.control}
              name="jobsiteAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Jobsite Address / City *</FormLabel>
                  <FormControl>
                    <Input placeholder="123 Project Road, Coastal City" {...field} data-testid="input-compact-address" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="projectType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Project Type *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-compact-project-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="construction">Construction Site</SelectItem>
                      <SelectItem value="event">Special Event</SelectItem>
                      <SelectItem value="residential">Residential</SelectItem>
                      <SelectItem value="emergency">Emergency/Disaster</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Start Date *</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} data-testid="input-compact-start-date" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="estimatedLength"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs">Duration *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-compact-duration">
                        <SelectValue placeholder="How long?" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1-week">Less than 1 week</SelectItem>
                      <SelectItem value="1-month">1 Month</SelectItem>
                      <SelectItem value="3-months">3 Months</SelectItem>
                      <SelectItem value="6-months">6 Months+</SelectItem>
                      <SelectItem value="indefinite">Indefinite</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 items-end">
            <div className="lg:col-span-3">
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs">Additional Details</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Specific requirements, gate needs, linear footage estimates, etc." 
                        className="resize-none min-h-[44px]"
                        {...field} 
                        value={field.value || ''}
                        data-testid="textarea-compact-message"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20"
              disabled={isPending}
              data-testid="button-compact-submit"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
                </>
              ) : (
                "Submit Quote Request"
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
