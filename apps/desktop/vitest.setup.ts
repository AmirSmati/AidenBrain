import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Testing Library's automatic cleanup is only auto-registered when vitest
// globals are enabled. Globals are off here (tests import from 'vitest'
// explicitly), so the teardown is registered by hand — without it each
// render leaks into the next test's document.
afterEach(() => {
  cleanup()
})
