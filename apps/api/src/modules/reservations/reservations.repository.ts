import {
  ServerResult,
  type Result,
  type UpdateReservationInput,
  type ReadReservation,
  type ReadReservations,
  CreateReservationInput,
} from "@training-center/shared";

import { eq } from "drizzle-orm";

import { db } from "../../database/db.js";
import { reservation } from "../../database/schema/reservation.schema.js";
import { handleDatabaseError } from "../../utils/database-error.js";

async function create(
  data: CreateReservationInput,
): Promise<Result<ReadReservation>> {
  try {
    const [result] = await db.insert(reservation).values(data).returning();

    return ServerResult.success(result, 201);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

async function update(
  id: number,
  data: UpdateReservationInput,
): Promise<Result<ReadReservation>> {
  try {
    const [result] = await db
      .update(reservation)
      .set(data)
      .where(eq(reservation.id, id))
      .returning();

    if (!result) {
      return ServerResult.failure("Reservation not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

async function remove(id: number): Promise<Result<ReadReservation>> {
  try {
    const [result] = await db
      .delete(reservation)
      .where(eq(reservation.id, id))
      .returning();

    if (!result) {
      return ServerResult.failure("Reservation not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

async function get(id: number): Promise<Result<ReadReservation>> {
  try {
    const [result] = await db
      .select()
      .from(reservation)
      .where(eq(reservation.id, id))
      .limit(1);

    if (!result) {
      return ServerResult.failure("Reservation not found", 404);
    }

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

async function all(): Promise<Result<ReadReservations>> {
  try {
    const result = await db.select().from(reservation);

    return ServerResult.success(result);
  } catch (error) {
    return handleDatabaseError(error);
  }
}

export const reservationsRepository = {
  create,
  update,
  remove,
  get,
  all,
};
