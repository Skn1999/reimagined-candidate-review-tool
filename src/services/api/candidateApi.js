import { apiClient } from "./apiClient";

/**
 * Candidate API Service
 * Handles backend HTTP communication for candidate operations and job metadata.
 */
export const candidateApi = {
  /**
   * Fetch a paginated list of candidate summaries
   *
   * @param {{ page?: number, pageSize?: number, stage?: string }} [params]
   * @returns {Promise<{ items: Array<object>, total: number, page: number, page_size: number }>}
   */
  async getCandidates({ page = 1, pageSize = 25, stage } = {}) {
    return apiClient.get("/candidates", {
      params: {
        page,
        pageSize,
        ...(stage ? { stage } : {}),
      },
    });
  },

  /**
   * Fetch all candidate summaries across pages (useful for Attention Map counts)
   *
   * @param {{ stage?: string, pageSize?: number }} [options]
   * @returns {Promise<Array<object>>}
   */
  async getAllCandidates({ stage, pageSize = 50 } = {}) {
    let currentPage = 1;
    let allItems = [];
    let total = Infinity;

    while (allItems.length < total) {
      const response = await this.getCandidates({ page: currentPage, pageSize, stage });
      allItems = allItems.concat(response.items || []);
      total = response.total;

      if (!response.items || response.items.length === 0 || allItems.length >= total) {
        break;
      }
      currentPage++;
    }

    return allItems;
  },

  /**
   * Fetch full candidate details including form_answers
   *
   * @param {string} id - Candidate ID
   * @returns {Promise<object>}
   */
  async getCandidateById(id) {
    if (!id) throw new Error("Candidate ID is required to fetch details.");
    return apiClient.get(`/candidates/${encodeURIComponent(id)}`);
  },

  /**
   * Update candidate stage
   *
   * @param {string} id - Candidate ID
   * @param {string} stage - Target stage
   * @returns {Promise<object>}
   */
  async updateCandidateStage(id, stage) {
    if (!id) throw new Error("Candidate ID is required to update stage.");
    if (!stage) throw new Error("Stage is required for stage update.");

    return apiClient.patch(`/candidates/${encodeURIComponent(id)}`, { stage });
  },

  /**
   * Fetch job metadata and stage definitions
   *
   * @returns {Promise<object>}
   */
  async getJob() {
    return apiClient.get("/job");
  },
};

export default candidateApi;
