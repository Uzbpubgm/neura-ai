import type { ApiRequest, ApiResponse } from '../server/types.js'

// Image generation is intentionally paused. Keep the endpoint closed server-side
// so stale clients or direct requests cannot reserve credits or call a provider.
export default async function handler(_req: ApiRequest, res: ApiResponse) {
  return res.status(503).json({
    error: 'IMAGE_FEATURE_PAUSED',
    message: 'Image generation is temporarily paused.',
  })
}
