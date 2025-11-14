/**
 * @summary
 * Business logic for note operations
 *
 * @module services/note/noteRules
 *
 * @description
 * Implements business rules and database operations for note management.
 * All operations include account-based isolation for multi-tenancy support.
 */

import { NoteCreateRequest, NoteCreateResponse } from './noteTypes';
import { dbRequest, ExpectedReturn } from '@/utils/database';

/**
 * @summary
 * Creates a new note with title and content
 *
 * @function noteCreate
 *
 * @param {NoteCreateRequest} params - Note creation parameters
 * @param {number} params.idAccount - Account identifier
 * @param {number} params.idUser - User identifier
 * @param {string} params.title - Note title
 * @param {string} params.content - Note content
 *
 * @returns {Promise<NoteCreateResponse>} Created note identifier
 *
 * @throws {ValidationError} When parameters fail validation
 * @throws {BusinessRuleError} When business rules are violated
 * @throws {DatabaseError} When database operation fails
 *
 * @example
 * const note = await noteCreate({
 *   idAccount: 1,
 *   idUser: 123,
 *   title: 'Meeting Notes',
 *   content: 'Discussed project timeline and deliverables'
 * });
 */
export async function noteCreate(params: NoteCreateRequest): Promise<NoteCreateResponse> {
  const result = await dbRequest('[functional].[spNoteCreate]', params, ExpectedReturn.Single);

  return result;
}
