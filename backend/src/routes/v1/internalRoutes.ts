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

const router = Router();

// Internal routes will be added here as features are implemented
// Example structure:
// router.use('/note', noteRoutes);
// router.use('/tag', tagRoutes);

export default router;
