"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export interface FormField {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "date" | "select";
  required?: boolean;
  options?: { value: string; label: string }[];
  defaultValue?: string;
  placeholder?: string;
}

interface FormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  fields: FormField[];
  onSubmit: (data: Record<string, string>) => Promise<{ success: boolean; error?: string }>;
  submitLabel?: string;
  initialData?: Record<string, string>;
}

export function FormDialog({
  open,
  onOpenChange,
  title,
  fields,
  onSubmit,
  submitLabel = "حفظ",
  initialData,
}: FormDialogProps) {
  const [formData, setFormData] = useState<Record<string, string>>(
    initialData ?? {}
  );
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const result = await onSubmit(formData);
      if (result.success) {
        toast.success("تم الحفظ بنجاح");
        onOpenChange(false);
        setFormData({});
      } else {
        toast.error(result.error ?? "حدث خطأ");
      }
    });
  };

  const updateField = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg" dir="rtl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name} className="space-y-2">
              <Label htmlFor={field.name}>
                {field.label}
                {field.required && <span className="text-destructive mr-1">*</span>}
              </Label>
              {field.type === "textarea" ? (
                <Textarea
                  id={field.name}
                  value={formData[field.name] ?? field.defaultValue ?? ""}
                  onChange={(e) => updateField(field.name, e.target.value)}
                  required={field.required}
                  placeholder={field.placeholder}
                />
              ) : field.type === "select" && field.options ? (
                <Select
                  value={formData[field.name] ?? field.defaultValue ?? ""}
                  onValueChange={(v) => updateField(field.name, v)}
                  required={field.required}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={field.placeholder ?? "اختر..."} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id={field.name}
                  type={field.type ?? "text"}
                  value={formData[field.name] ?? field.defaultValue ?? ""}
                  onChange={(e) => updateField(field.name, e.target.value)}
                  required={field.required}
                  placeholder={field.placeholder}
                />
              )}
            </div>
          ))}
          <div className="flex gap-2 justify-end pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "جاري الحفظ..." : submitLabel}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
