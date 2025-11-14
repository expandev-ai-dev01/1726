/**
 * @api {post} /api/v1/internal/note Create Note
 * @apiName CreateNote
 * @apiGroup Note
 * @apiVersion 1.0.0
 *
 * @apiDescription Creates a new note with title and content for the authenticated user
 *
 * @apiParam {String} title Note title (maximum 255 characters)
 * @apiParam {String} content Note content
 *
 * @apiSuccess {Number} idNote Note identifier
 *
 * @apiError {String} titleRequired Title is required
 * @apiError {String} contentRequired Content is required
 * @apiError {String} titleExceedsMaxLength Title exceeds 255 characters
 * @apiError {String} userDoesNotBelongToAccount User does not belong to account
 * @apiError {String} UnauthorizedError User lacks permission
 * @apiError {String} ServerError Internal server error
 */

import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { noteCreate } from '@/services/note';
import { successResponse, errorResponse } from '@/utils/response';

/**
 * @summary
 * Validation schema for note creation
 */
const bodySchema = z.object({
  title: z.string().min(1).max(255),
  content: z.string().min(1),
});

/**
 * @summary
 * HTTP POST handler for creating a new note
 *
 * @function postHandler
 *
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @param {NextFunction} next - Express next function
 *
 * @returns {Promise<void>}
 */
export async function postHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    /**
     * @validation Request body validation
     * @throw {ValidationError}
     */
    const validated = bodySchema.parse(req.body);

    /**
     * @rule {fn-note-creation} Extract user credentials from request
     * @remarks In production, these would come from authentication middleware
     */
    const idAccount = 1; // TODO: Extract from authenticated session
    const idUser = 1; // TODO: Extract from authenticated session

    /**
     * @rule {fn-note-creation} Create note with validated data
     */
    const data = await noteCreate({
      idAccount,
      idUser,
      title: validated.title,
      content: validated.content,
    });

    res.status(201).json(successResponse(data));
  } catch (error: any) {
    /**
     * @rule {db-error-handling} Handle specific database errors
     */
    if (error.number === 51000) {
      res.status(400).json(errorResponse(error.message, 'VALIDATION_ERROR'));
    } else if (error.name === 'ZodError') {
      res.status(400).json(errorResponse('Invalid request data', 'VALIDATION_ERROR', error.errors));
    } else {
      next(error);
    }
  }
}
