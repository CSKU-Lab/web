"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import useMySemesters from "~/features/core/home/hooks/useMySemesters";

export const ALL_SEMESTERS = "all";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

function SemesterSelect({ value, onChange }: Props) {
  const { data: semesters = [], isLoading } = useMySemesters();

  return (
    <Select value={value} onValueChange={onChange} disabled={isLoading}>
      <SelectTrigger className="w-full sm:w-48">
        <SelectValue placeholder="All semesters" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_SEMESTERS}>All semesters</SelectItem>
        {semesters.map((semester) => (
          <SelectItem key={semester.id} value={semester.id}>
            {semester.name} · {semester.type}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default SemesterSelect;
