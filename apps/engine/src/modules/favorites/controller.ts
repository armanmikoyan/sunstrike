import type { Request, Response } from "express";
import { badRequest, parsePageQuery, unauthorized } from "@/shared/utils";
import * as service from "./service";

export async function listFavorites(request: Request, response: Response) {
  const auth = request.auth;

  if (!auth) throw unauthorized();

  const parsed = parsePageQuery(request.query);

  if (!parsed.ok) throw badRequest(parsed.message);

  const page = await service.listFavorites(auth.userId, parsed.value);

  response.status(200).json(page);
}

export async function listFavoriteIds(request: Request, response: Response) {
  const auth = request.auth;

  if (!auth) throw unauthorized();

  response.status(200).json(await service.listFavoriteIds(auth.userId));
}

export async function addFavorite(request: Request<{ id: string }>, response: Response) {
  const auth = request.auth;

  if (!auth) throw unauthorized();

  await service.addFavorite(auth.userId, request.params.id);

  response.status(204).end();
}

export async function removeFavorite(request: Request<{ id: string }>, response: Response) {
  const auth = request.auth;

  if (!auth) throw unauthorized();

  await service.removeFavorite(auth.userId, request.params.id);

  response.status(204).end();
}
