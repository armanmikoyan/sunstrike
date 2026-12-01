import type { Request, Response } from "express";
import { badRequest, parsePageQuery, unauthorized } from "@/shared/utils";
import * as service from "./service";

export async function getBalance(request: Request, response: Response) {
  const auth = request.auth;

  if (!auth) throw unauthorized();

  const balance = await service.getBalance(auth.userId);

  response.status(200).json({ balance });
}

export async function listTransactions(request: Request, response: Response) {
  const auth = request.auth;

  if (!auth) throw unauthorized();

  const parsed = parsePageQuery(request.query);

  if (!parsed.ok) throw badRequest(parsed.message);

  const page = await service.listTransactions(auth.userId, parsed.value);

  response.status(200).json(page);
}
