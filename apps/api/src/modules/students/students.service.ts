import type {
  CreateStudentInput,
  UpdateStudentInput,
  ReadStudent,
  ReadStudents,
  Result,
  StudentDetails,
  ReadStudentsResponse,
  StudentFilters,
} from "@training-center/shared";

import * as repository from "./students.repository.js";
import { withPermission } from "../../utils/with-permission.js";

// Get allBy Students
export const allBy = withPermission(
  async (
    filters: StudentFilters,
  ): Promise<Result<ReadStudentsResponse>> => {
    return repository.allBy(filters);
  },
  "students",
  "read",
);
// Get Student
export const get = withPermission(
  async (id: number): Promise<Result<StudentDetails>> => {
    return repository.get(id);
  },
  "students",
  "read",
);

// Create Student
export const create = withPermission(
  async (data: CreateStudentInput): Promise<Result<ReadStudent>> => {
    return repository.create(data);
  },
  "students",
  "create",
);

// Update Student
export const update = withPermission(
  async (
    id: number,
    data: UpdateStudentInput,
  ): Promise<Result<ReadStudent>> => {
    return repository.update(id, data);
  },
  "students",
  "update",
);

// Remove Student
export const remove = withPermission(
  async (id: number): Promise<Result<ReadStudent>> => {
    return repository.remove(id);
  },
  "students",
  "delete",
);
