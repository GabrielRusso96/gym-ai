"use client";

import { useAuth } from "@/context/auth";
import AuthGuard from "@/components/AuthGuard";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/api";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SelectGroup } from "@radix-ui/react-select";
import { experience, goals, muscles, equipments } from "./data";
import { MultiSelect } from "@/components/ui/multi-select";

const experienceValues = experience.map(g => g.value) as [string, ...string[]]
const goalValues = goals.map(g => g.value) as [string, ...string[]]

const schema = z.object({
  goal: z.enum(goalValues),
  experience: z.enum(experienceValues),
  daysPerWeek: z.coerce.number().min(1).max(7),
  focusMuscles: z.string().optional(),            // vírgulas
  availableEquipment: z.string().optional(),      // vírgulas
  sessionMinutes: z.coerce.number().min(20).max(120).optional(),
  injuriesOrLimits: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

type Plan = {
  id: string;
  plan: {
    title: string;
    notes?: string;
    days: {
      day: number;
      focus: string;
      exercises: { name: string; sets: number; reps: string; restSec: number; tempo?: string; equipment?: string }[];
      finisher?: string;
    }[];
    weeklyProgression?: string;
  };
};

export default function GenerateWorkoutPage() {
  const { token } = useAuth();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [selectedMuscles, setSelectedMuscles] = useState<string[]>([]);
  const [selectedEquipments, setSelectedEquipments] = useState<string[]>([]);

  const { register, control, handleSubmit, formState: { isSubmitting, errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      sessionMinutes: 50,
      daysPerWeek: 3,
    }
  });

  const onSubmit = async (data: FormData) => {
    console.log('data', data)

    const payload = {
      ...data,
      focusMuscles: selectedMuscles ? selectedMuscles.join(', ') : "",
      availableEquipment: selectedEquipments ? selectedEquipments.join(', ') : "",
    };

    console.log('payload', payload)

    const res = await api.post<Plan>("/ai/generate-workout", payload, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setPlan(res.data);
  };

  return (
    <AuthGuard>
      <div className="max-w-3xl mx-auto p-6 space-y-8">
        <h1 className="text-2xl font-semibold">Gerar Treino</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="experience">Experiência</Label>
            <Controller
              control={control}
              name="experience"
              render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecione o nível" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {experience.map((e) => (
                        <SelectItem value={e.value}>{e.label}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.experience && <p className="text-sm text-red-600">{errors.experience.message}</p>}
          </div>

          <div>
            <Label htmlFor="goal">Objetivo</Label>
            <Controller
              control={control}
              name="goal"
              render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecione o objetivo do treino" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {goals.map((goal) => (
                        <SelectItem value={goal.value}>{goal.label}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.goal && <p className="text-sm text-red-600">{errors.goal.message}</p>}
          </div>

          <div>
            <Label htmlFor="sessionMinutes">Minutos por sessão</Label>
            <Input id="sessionMinutes" type="number" min={20} max={120} {...register("sessionMinutes")} />
          </div>

          <div>
            <Label htmlFor="daysPerWeek">Dias por semana</Label>
            <Input id="daysPerWeek" type="number" min={1} max={7} {...register("daysPerWeek")} />
            {errors.daysPerWeek && <p className="text-sm text-red-600">{errors.daysPerWeek.message}</p>}
          </div>

          <div className="col-span-2">
            <Label htmlFor="focusMuscles">Grupos foco (Max 3)</Label>
            <MultiSelect
              options={muscles.map(m => ({ label: m.label, value: m.value })) ?? []}
              selected={selectedMuscles}
              onChange={setSelectedMuscles}
              placeholder="Selecione opções..."
            />
          </div>

          <div className="col-span-2">
            <Label htmlFor="availableEquipment">Equipamentos (vírgulas)</Label>
            <MultiSelect
              options={equipments.map(m => ({ label: m.label, value: m.value })) ?? []}
              selected={selectedEquipments}
              onChange={setSelectedEquipments}
              placeholder="Selecione opções..."
            />
          </div>

          <div className="col-span-2">
            <Label htmlFor="injuriesOrLimits">Lesões/limitações</Label>
            <Input id="injuriesOrLimits" placeholder="ex: dor no ombro direito" {...register("injuriesOrLimits")} />
          </div>

          <div className="col-span-2">
            <Button disabled={isSubmitting} type="submit" className="w-full">
              {isSubmitting ? "Gerando..." : "Gerar plano"}
            </Button>
          </div>
        </form>

        {plan && (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">{plan.plan.title}</h2>
            {plan.plan.notes && <p className="text-sm opacity-80">{plan.plan.notes}</p>}
            <div className="space-y-6">
              {plan.plan.days.map(d => (
                <div key={d.day} className="rounded-2xl border p-4">
                  <h3 className="font-medium">Dia {d.day} — {d.focus}</h3>
                  <ul className="mt-2 space-y-2">
                    {d.exercises.map((ex, i) => (
                      <li key={i} className="text-sm">
                        <span className="font-medium">{ex.name}</span>
                        {` — ${ex.sets}x ${ex.reps}`} {ex.restSec ? ` | descanso ${ex.restSec}s` : ""}
                        {ex.tempo ? ` | tempo ${ex.tempo}` : ""}
                        {ex.equipment ? ` | equip.: ${ex.equipment}` : ""}
                      </li>
                    ))}
                  </ul>
                  {d.finisher && <p className="text-sm mt-2 italic">Finisher: {d.finisher}</p>}
                </div>
              ))}
            </div>
            {plan.plan.weeklyProgression && (
              <p className="text-sm opacity-80">
                {plan.plan.weeklyProgression}
              </p>
            )}
          </section>
        )}
      </div>
    </AuthGuard>
  );
}
