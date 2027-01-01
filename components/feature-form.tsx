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
import { cn } from "@/lib/utils";
import { featureFormSchema, type FeatureFormData } from "@/lib/validation";

interface FeatureFormProps {
  submitLabel: string;
  /** Resolves to true when the request was saved, which clears the form. */
  onSubmit: (data: FeatureFormData) => Promise<boolean>;
  /** Session storage key of a draft saved before the visitor signed in. */
  draftKey?: string;
  inputClassName?: string;
  errorClassName?: string;
  buttonClassName?: string;
}

function takeDraft(key: string): FeatureFormData | null {
  try {
    const saved = sessionStorage.getItem(key);
    if (!saved) return null;
    sessionStorage.removeItem(key);
    return featureFormSchema.parse(JSON.parse(saved));
  } catch {
    return null;
  }
}

export function FeatureForm({
  submitLabel,
  onSubmit,
  draftKey,
  inputClassName,
  errorClassName,
  buttonClassName,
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
                  className={cn("shadow-none", inputClassName)}
                  {...field}
                />
              </FormControl>
              <FormMessage className={errorClassName} />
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
                  className={cn("min-h-24 shadow-none", inputClassName)}
                  {...field}
                />
              </FormControl>
              <FormMessage className={errorClassName} />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className={cn("w-full", buttonClassName)}
        >
          {isSubmitting && <LoadingSpinner size="sm" />}
          {submitLabel}
        </Button>
      </form>
    </Form>
  );
}
