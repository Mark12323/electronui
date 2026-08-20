const { URL } = require('node:url')

class EdgeUnavailableException extends Error {
  constructor(message = 'AISurv Edge is unavailable') {
    super(message)
    this.name = 'EdgeUnavailableException'
  }
}

class IncompatibleEdgeException extends Error {
  constructor(message = 'AISurv Edge API is incompatible') {
    super(message)
    this.name = 'IncompatibleEdgeException'
  }
}

class EdgeRequestException extends Error {
  constructor(status, detail) {
    super(detail)
    this.name = 'EdgeRequestException'
    this.status = status
    this.detail = detail
  }
}

class AuthenticationRequiredException extends Error {
  constructor(message = 'Authentication is required') {
    super(message)
    this.name = 'AuthenticationRequiredException'
  }
}

function resolveLoopbackBaseUri(value = process.env.AISURV_EDGE_BASE_URI || 'http://127.0.0.1:8080') {
  const uri = new URL(value)
  const allowedHosts = new Set(['127.0.0.1', 'localhost', '::1'])
  if (uri.protocol !== 'http:' || !allowedHosts.has(uri.hostname)) {
    throw new Error('AISURV_EDGE_BASE_URI must point to a loopback HTTP host')
  }
  return uri.toString().replace(/\/$/, '')
}

// This boundary is intentionally small until the fixed Edge endpoint contract is wired.
// Renderer code never receives a raw fetch or SSE object.
class EdgeApiClient {
  constructor(baseUri = resolveLoopbackBaseUri()) {
    this.baseUri = resolveLoopbackBaseUri(baseUri)
  }

  async request() {
    throw new EdgeUnavailableException(`Connect the AISurv Edge service at ${this.baseUri}`)
  }

  installationCheck() { return this.request() }
  createAdminAccount() { return this.request() }
  login() { return this.request() }
  logout() { return Promise.resolve({ ok: true }) }
  dashboardSummary() { return this.request() }
  queryEvents() { return this.request() }
  processingMetrics() { return this.request() }
  listCameraGroups() { return this.request() }
  listCameras() { return this.request() }
  snapshot() { return this.request() }
  liveMonitorFrame() { return this.request() }
  reviewIncident() { return this.request() }
  incidentEvidence() { return this.request() }
  acknowledgeIncident() { return this.request() }
  escalateIncident() { return this.request() }
  evidenceContent() { return this.request() }
  downloadEvidenceContent() { return this.request() }
  verifyEvidence() { return this.request() }
  queryAudit() { return this.request() }
  listUsers() { return this.request() }
  listRoles() { return this.request() }
  createUser() { return this.request() }
  setUserEnabled() { return this.request() }
  assignUserRole() { return this.request() }
  resetUserPassword() { return this.request() }
}

module.exports = {
  AuthenticationRequiredException,
  EdgeApiClient,
  EdgeRequestException,
  EdgeUnavailableException,
  IncompatibleEdgeException,
  resolveLoopbackBaseUri,
}
