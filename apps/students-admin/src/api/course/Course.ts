import { Teacher } from "../teacher/Teacher";

export type Course = {
  createdAt: Date;
  description: string | null;
  endDate: Date | null;
  id: string;
  startDate: Date | null;
  teacher?: Teacher | null;
  title: string | null;
  updatedAt: Date;
};
