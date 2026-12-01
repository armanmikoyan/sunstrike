import type { Request, Response } from "express";
import { badRequest } from "@/shared/utils";
import * as service from "./service";
import { parseKeysQuery } from "./utils";

export async function getEntries(request: Request, response: Response) {
  const parsed = parseKeysQuery(request.query);

  if (!parsed.ok) throw badRequest(parsed.message);

  const result = await service.getEntries(parsed.value);

  response.status(200).json(result);
}

export async function getEntry(request: Request<{ key: string }>, response: Response) {
  const result = await service.getEntry(request.params.key);

  response.status(200).json(result);
}
