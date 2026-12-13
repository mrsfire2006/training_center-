import type {
  CreateCourseInput,
  UpdateCourseInput,
} from "@training-center/shared";

import { withPermission } from "../../utils/with-permission.js";
import { coursesRepository } from "./courses.repository.js";

export const all = withPermission(
  async () => coursesRepository.all(),
  "courses",
  "read",
);

export const get = withPermission(
  async (id: number) => coursesRepository.get(id),
  "courses",
  "read",
);

export const create = withPermission(
  async (data: CreateCourseInput) => coursesRepository.create(data),
  "courses",
  "create",
);

export const update = withPermission(
  async (id: number, data: UpdateCourseInput) =>
    coursesRepository.update(id, data),
  "courses",
  "update",
);

export const remove = withPermission(
  async (id: number) => coursesRepository.remove(id),
  "courses",
  "delete",
);
