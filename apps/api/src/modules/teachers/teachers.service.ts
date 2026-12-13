import type {
  CreateTeacherInput,
  UpdateTeacherInput,
} from "@training-center/shared";

import { withPermission } from "../../utils/with-permission.js";
import { teachersRepository } from "./teachers.repository.js";

// Get all teachers
export const all = withPermission(
  async () => teachersRepository.all(),
  "teachers",
  "read",
);

// Get teacher by ID
export const get = withPermission(
  async (id: number) => teachersRepository.get(id),
  "teachers",
  "read",
);

// Create teacher
export const create = withPermission(
  async (data: CreateTeacherInput) => teachersRepository.create(data),
  "teachers",
  "create",
);

// Update teacher
export const update = withPermission(
  async (id: number, data: UpdateTeacherInput) =>
    teachersRepository.update(id, data),
  "teachers",
  "update",
);

// Delete teacher
export const remove = withPermission(
  async (id: number) => teachersRepository.remove(id),
  "teachers",
  "delete",
);
