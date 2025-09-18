"use client";

import { useState } from "react";
import { MultiSelect, Option } from "./ui/multi-select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

export default function MultiSelectExample() {
  const [selectedMuscleGroups, setSelectedMuscleGroups] = useState<string[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);

  const muscleGroups: Option[] = [
    { label: "Peito", value: "chest" },
    { label: "Costas", value: "back" },
    { label: "Ombros", value: "shoulders" },
    { label: "Bíceps", value: "biceps" },
    { label: "Tríceps", value: "triceps" },
    { label: "Abdômen", value: "abs" },
    { label: "Quadríceps", value: "quads" },
    { label: "Isquiotibiais", value: "hamstrings" },
    { label: "Panturrilhas", value: "calves" },
    { label: "Glúteos", value: "glutes" },
  ];

  const equipment: Option[] = [
    { label: "Peso Livre", value: "free_weight" },
    { label: "Máquina", value: "machine" },
    { label: "Cabo", value: "cable" },
    { label: "Resistência", value: "resistance" },
    { label: "Corpo", value: "bodyweight" },
    { label: "Kettlebell", value: "kettlebell" },
    { label: "Medicine Ball", value: "medicine_ball" },
    { label: "TRX", value: "trx" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Multi-Select com shadcn/ui</CardTitle>
          <CardDescription>
            Exemplo de como usar o componente MultiSelect personalizado
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Grupos Musculares</label>
            <MultiSelect
              options={muscleGroups}
              selected={selectedMuscleGroups}
              onChange={setSelectedMuscleGroups}
              placeholder="Selecione grupos musculares..."
              searchPlaceholder="Buscar grupos musculares..."
            />
            {selectedMuscleGroups.length > 0 && (
              <p className="text-sm text-muted-foreground">
                Selecionados: {selectedMuscleGroups.length} grupo(s)
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Equipamentos</label>
            <MultiSelect
              options={equipment}
              selected={selectedEquipment}
              onChange={setSelectedEquipment}
              placeholder="Selecione equipamentos..."
              searchPlaceholder="Buscar equipamentos..."
            />
            {selectedEquipment.length > 0 && (
              <p className="text-sm text-muted-foreground">
                Selecionados: {selectedEquipment.length} equipamento(s)
              </p>
            )}
          </div>

          <div className="pt-4 border-t">
            <h4 className="font-medium mb-2">Valores Selecionados:</h4>
            <div className="space-y-2">
              <div>
                <strong>Grupos Musculares:</strong>
                <pre className="text-sm bg-muted p-2 rounded mt-1">
                  {JSON.stringify(selectedMuscleGroups, null, 2)}
                </pre>
              </div>
              <div>
                <strong>Equipamentos:</strong>
                <pre className="text-sm bg-muted p-2 rounded mt-1">
                  {JSON.stringify(selectedEquipment, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

