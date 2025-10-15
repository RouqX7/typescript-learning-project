import { z } from 'zod';

export interface ValidationFields {
  [key: string]: z.ZodTypeAny;
}

export class BaseSchemas {
  /**
   * Creates a generic entity creation schema
   * @param fields - Validation fields for the entity
   * @returns Zod schema for entity creation
   */
  static createEntitySchema<T>(fields: ValidationFields): z.ZodType<T> {
    return z.object(fields) as unknown as z.ZodType<T>;
  }

  /**
   * Creates a generic entity update schema (all fields optional)
   * @param fields - Validation fields for the entity
   * @returns Zod schema for entity updates
   */
  static updateEntitySchema<T>(fields: ValidationFields): z.ZodType<T> {
    return z.object(fields).partial() as unknown as z.ZodType<T>;
  }

  /**
   * Creates a schema with common fields for all entities
   * @param customFields - Entity-specific fields
   * @returns Zod schema with common + custom fields
   */
  static createWithCommonFields<T>(customFields: ValidationFields): z.ZodType<T> {
    const commonFields = {
      id: z.string().uuid().optional(),
      created_at: z.string().datetime().optional(),
      updated_at: z.string().datetime().optional(),
    };

    return z.object({
      ...commonFields,
      ...customFields,
    }) as unknown as z.ZodType<T>;
  }

  /**
   * Creates a pagination schema
   * @returns Zod schema for pagination parameters
   */
  static createPaginationSchema() {
    return z.object({
      page: z.number().int().positive().default(1),
      limit: z.number().int().positive().max(100).default(20),
      offset: z.number().int().nonnegative().optional(),
      orderBy: z.string().optional(),
      ascending: z.boolean().default(true),
    });
  }

  /**
   * Creates a search schema
   * @returns Zod schema for search parameters
   */
  static createSearchSchema() {
    return z.object({
      q: z.string().min(1, 'Search term is required'),
      page: z.number().int().positive().default(1),
      limit: z.number().int().positive().max(100).default(20),
      fields: z.array(z.string()).optional(),
    });
  }

  /**
   * Creates a filter schema with common filters
   * @param customFilters - Entity-specific filters
   * @returns Zod schema for filtering
   */
  static createFilterSchema(customFilters: ValidationFields = {}) {
    const commonFilters = {
      created_after: z.string().datetime().optional(),
      created_before: z.string().datetime().optional(),
      updated_after: z.string().datetime().optional(),
      updated_before: z.string().datetime().optional(),
      is_active: z.boolean().optional(),
    };

    return z.object({
      ...commonFilters,
      ...customFilters,
    });
  }

  /**
   * Creates a batch operation schema
   * @param itemSchema - Schema for individual items
   * @returns Zod schema for batch operations
   */
  static createBatchSchema<T>(itemSchema: z.ZodType<T>) {
    return z.object({
      items: z.array(itemSchema).min(1, 'At least one item is required').max(100, 'Maximum 100 items per batch'),
    });
  }

  /**
   * Creates a bulk update schema
   * @param updateSchema - Schema for individual updates
   * @returns Zod schema for bulk updates
   */
  static createBulkUpdateSchema<T>(updateSchema: z.ZodType<T>) {
    return z.object({
      updates: z.array(z.object({
        id: z.string().uuid(),
        data: updateSchema,
      })).min(1, 'At least one update is required').max(100, 'Maximum 100 updates per batch'),
    });
  }

  /**
   * Creates a soft delete schema
   * @returns Zod schema for soft delete operations
   */
  static createSoftDeleteSchema() {
    return z.object({
      reason: z.string().optional(),
      deleted_by: z.string().uuid().optional(),
    });
  }

  /**
   * Creates a restore schema
   * @returns Zod schema for restore operations
   */
  static createRestoreSchema() {
    return z.object({
      restored_by: z.string().uuid().optional(),
    });
  }

  /**
   * Creates a validation schema for common entity operations
   * @param entityName - Name of the entity
   * @param fields - Entity-specific fields
   * @returns Object with all common schemas
   */
  static createEntitySchemas<T>(entityName: string, fields: ValidationFields) {
    return {
      create: this.createEntitySchema<T>(fields),
      update: this.updateEntitySchema<T>(fields),
      withCommon: this.createWithCommonFields<T>(fields),
      pagination: this.createPaginationSchema(),
      search: this.createSearchSchema(),
      filter: this.createFilterSchema(),
      batch: this.createBatchSchema(this.createEntitySchema<T>(fields)),
      bulkUpdate: this.createBulkUpdateSchema(this.updateEntitySchema<T>(fields)),
      softDelete: this.createSoftDeleteSchema(),
      restore: this.createRestoreSchema(),
    };
  }
}
