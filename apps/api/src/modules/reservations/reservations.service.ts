import {
  type CreateReservationInput,
  type UpdateReservationInput,
} from "@training-center/shared";

import { reservationsRepository } from "./reservations.repository.js";
import { withPermission } from "../../utils/with-permission.js";

export const all = withPermission(
  async () => reservationsRepository.all(),
  "reservations",
  "read",
);

export const get = withPermission(
  async (id: number) => reservationsRepository.get(id),
  "reservations",
  "read",
);

export const create = withPermission(
  async (data: CreateReservationInput) => reservationsRepository.create(data),
  "reservations",
  "create",
);

export const update = withPermission(
  async (id: number, data: UpdateReservationInput) =>
    reservationsRepository.update(id, data),
  "reservations",
  "update",
);

export const remove = withPermission(
  async (id: number) => reservationsRepository.remove(id),
  "reservations",
  "delete",
);
