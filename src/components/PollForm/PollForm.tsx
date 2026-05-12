"use client";

import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { createPollSchema, type CreatePollFormData } from "@/lib/validations";

export interface PollFormProps {
  onSubmit: (data: CreatePollFormData) => void;
  loading?: boolean;
  error?: string | null;
}

export function PollForm({ onSubmit, loading = false, error }: PollFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePollFormData>({
    resolver: zodResolver(createPollSchema),
    defaultValues: {
      title: "",
      start_date: "",
      end_date: "",
      options: [{ text: "" }, { text: "" }, { text: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options",
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Input
        label="Título da enquete"
        placeholder="Ex: Qual a melhor linguagem de programação?"
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Data de início"
          type="datetime-local"
          error={errors.start_date?.message}
          {...register("start_date")}
        />
        <Input
          label="Data de término"
          type="datetime-local"
          error={errors.end_date?.message}
          {...register("end_date")}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-zinc-300">
            Opções da enquete
            <span className="ml-1.5 text-xs text-zinc-500 font-normal">
              (mínimo 3)
            </span>
          </label>
          <span className="text-xs text-zinc-500">{fields.length} opções</span>
        </div>

        <div className="space-y-2">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-start gap-2">
              <div className="flex-1">
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-xs text-zinc-600 font-mono select-none">
                    {index + 1}.
                  </span>
                  <input
                    placeholder={`Opção ${index + 1}`}
                    className={cn(
                      "w-full rounded-lg bg-surface-tertiary border border-surface-border text-white placeholder-zinc-500 pl-8 pr-3 py-2 text-sm transition-colors duration-200",
                      "focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50",
                      errors.options?.[index]?.text && "border-rose-500"
                    )}
                    {...register(`options.${index}.text`)}
                  />
                </div>
                {errors.options?.[index]?.text && (
                  <p className="text-xs text-rose-400 mt-1">
                    {errors.options[index]?.text?.message}
                  </p>
                )}
              </div>
              {fields.length > 3 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="mt-0.5 p-2 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-400/10 transition-colors"
                  aria-label={`Remover opção ${index + 1}`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>

        {errors.options?.root?.message && (
          <p className="text-xs text-rose-400">{errors.options.root.message}</p>
        )}
        {errors.options?.message && (
          <p className="text-xs text-rose-400">{errors.options.message}</p>
        )}

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => append({ text: "" })}
          className="w-full border-dashed"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Adicionar opção
        </Button>
      </div>

      {error && (
        <div className="rounded-lg bg-rose-500/10 border border-rose-500/20 px-4 py-3">
          <p className="text-sm text-rose-400">{error}</p>
        </div>
      )}

      <div className="flex items-center gap-3 pt-2">
        <Button
          type="button"
          variant="ghost"
          onClick={() => window.history.back()}
          disabled={loading}
        >
          Cancelar
        </Button>
        <Button type="submit" loading={loading} className="flex-1">
          Criar enquete
        </Button>
      </div>
    </form>
  );
}
