/**
 * @summary
 * Main API router with version management
 *
 * @module routes
 *
 * @description
 * Implements URL path versioning strategy for API evolution.
 * Routes are organized by version to ensure backward compatibility.
 */

import { Router } from 'express';
import v1Routes from './v1';

const router = Router();

// Version 1 (current stable)
router.use('/v1', v1Routes);

export default router;
