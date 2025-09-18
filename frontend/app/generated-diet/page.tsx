"use client";

import AuthGuard from "@/components/AuthGuard";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Controller, useForm } from "react-hook-form";
import { goals } from './data';
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/auth";
import { useState } from "react";
import { api } from "@/lib/api";

const goalValues = goals.map(g => g.value) as [string, ...string[]]

const schema = z.object({
  goal: z.enum(goalValues),
  height: z.string(),
  weight: z.string(),
  foodRestrictions: z.string(),
});

type FormData = z.infer<typeof schema>;

export default function GeneratedDietPage() {
  const { token } = useAuth();
  const [diet, setDiet] = useState<any | null>(null);

  const { register, control, handleSubmit, formState: { isSubmitting, errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      height: '',
      weight: '',
      foodRestrictions: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    console.log('data', data)

    const payload = {
      ...data,
    };

    const rest = await api.post("ai/generate-diet", payload, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setDiet(rest.data);

    console.log('dieta', diet);
  }

  return (
    <AuthGuard>
      <div className="max-w-3xl mx-auto p-6 space-y-8">
        <h1 className="text-2xl font-semibold">Gerar Dieta</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="grid">
          <Label>Objetivo</Label>
          <Controller
            control={control}
            name="goal"
            render={({ field }) => (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o objetivo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {goals.map((g) => (
                      <SelectItem value={g.value}>{g.label}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />

          <div>
            <Label htmlFor="height">Altura</Label>
            <Input id="height" type="text" {...register("height")} />
          </div>
          
          <div>
            <Label htmlFor="weight">Peso</Label>
            <Input id="weight" type="text" {...register("weight")} />
          </div>

          <div>
            <Label htmlFor="foodRestrictions">Alguma Restrição Alimentar? (Separado por vírgulas)</Label>
            <Input id="foodRestrictions" type="text" {...register("foodRestrictions")} />
          </div>
        </form>
      </div>
    </AuthGuard>
  )
}