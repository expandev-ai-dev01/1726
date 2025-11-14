/**
 * @summary
 * Internal (authenticated) API routes configuration
 *
 * @module routes/v1/internalRoutes
 *
 * @description
 * Defines authenticated endpoints requiring valid user credentials.
 * All routes include authentication middleware by default.
 */

import { Router } from 'express';
import * as noteController from '@/api/v1/internal/note/controller';

const router = Router();

// Note routes - /api/v1/internal/note
router.post('/note', noteController.postHandler);

export default router;
