import { z } from "zod";

export const createPollSchema = z
  .object({
    title: z
      .string()
      .min(3, "O título deve ter no mínimo 3 caracteres")
      .max(100, "O título deve ter no máximo 100 caracteres"),
    start_date: z.string().min(1, "A data de início é obrigatória"),
    end_date: z.string().min(1, "A data de término é obrigatória"),
    options: z
      .array(
        z.object({
          text: z
            .string()
            .min(1, "A opção não pode ser vazia")
            .max(200, "A opção deve ter no máximo 200 caracteres"),
        })
      )
      .min(3, "A enquete deve ter no mínimo 3 opções"),
  })
  .refine(
    (data) => {
      const start = new Date(data.start_date);
      const end = new Date(data.end_date);
      return end > start;
    },
    {
      message: "A data de término deve ser posterior à data de início",
      path: ["end_date"],
    }
  );

export type CreatePollFormData = z.infer<typeof createPollSchema>;
