import { apiClient } from "./apiClient";

/**
 * Queue API Service
 * Handles backend HTTP communication for queue datasets without embedding product ranking or judgement.
 */
export const queueApi = {
  /**
   * Fetch candidate items for a stage-scoped queue
   *
   * @param {{ stage?: string, page?: number, pageSize?: number }} [params]
   * @returns {Promise<{ items: Array<object>, total: number, page: number, page_size: number }>}
   */
  async fetchQueueCandidates({ stage, page = 1, pageSize = 50 } = {}) {
    return apiClient.get("/candidates", {
      params: {
        page,
        pageSize,
        ...(stage ? { stage } : {}),
      },
    });
  },

  /**
   * Fetch job workflow definitions including stages
   *
   * @returns {Promise<object>}
   */
  async fetchJobWorkflow() {
    return apiClient.get("/job");
  },
};

export default queueApi;
