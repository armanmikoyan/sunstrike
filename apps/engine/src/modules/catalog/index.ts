import * as service from "./service";
import { isGenerationMode, isGenerationTask } from "./utils";

/** Model registry: active models, capability validation, and provider sync. */
export const catalog = {
  isGenerationMode,
  isGenerationTask,
  listActiveModels: service.listActiveModels,
  getModel: service.getModel,
  validateGenerationSettings: service.validateGenerationSettings,
  validateGenerationInputs: service.validateGenerationInputs,
  setModelActive: service.setModelActive,
  registerProviderAdapter: service.registerProviderAdapter,
  syncProviderModels: service.syncProviderModels,
  syncFromProvider: service.syncFromProvider,
  syncAllProviders: service.syncAllProviders,
};

export type { CatalogProviderAdapter, ProviderSyncTarget, ProviderSyncUpdate } from "./providers/types";
export type {
  CapabilityValidationResult,
  CatalogModel,
  CatalogModelWithCost,
  GenerationMode,
  GenerationSettingsInput,
  GenerationTask,
  InputRole,
  InputSlot,
  ModelCapabilities,
  ModelInputKind,
  ModelVendor,
  ProviderCostUnit,
  UpsertProviderModelInput,
} from "./types";
