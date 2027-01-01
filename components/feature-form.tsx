"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Textarea } from "@/components/ui/textarea";
import { session } from "@/lib/session";
import { featureFormSchema, type FeatureFormData } from "@/lib/validation";

interface FeatureFormProps {
  submitLabel: string;
  /** Resolves to true when the request was saved, which clears the form. */
  onSubmit: (data: FeatureFormData) => Promise<boolean>;
  /** Session storage key of a draft saved before the visitor signed in. */
  draftKey?: string;
}

function takeDraft(key: string): FeatureFormData | null {
  const saved = session.take(key);
  try {
    return saved ? featureFormSchema.parse(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

export function FeatureForm({
  submitLabel,
  onSubmit,
  draftKey,
}: FeatureFormProps) {
  const form = useForm<FeatureFormData>({
    resolver: zodResolver(featureFormSchema),
    defaultValues: { title: "", description: "" },
  });
  const { reset } = form;
  const { isSubmitting } = form.formState;

  useEffect(() => {
    const draft = draftKey && takeDraft(draftKey);
    if (draft) reset(draft);
  }, [draftKey, reset]);

  const submit = async (data: FeatureFormData) => {
    if (await onSubmit(data)) reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)} className="space-y-4" noValidate>
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-inherit">Title</FormLabel>
              <FormControl>
                <Input
                  placeholder="Dark mode"
                  className="shadow-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-inherit">Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="What would it help you do?"
                  className="min-h-24 shadow-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting && <LoadingSpinner size="sm" />}
          {submitLabel}
        </Button>
      </form>
    </Form>
  );
}
