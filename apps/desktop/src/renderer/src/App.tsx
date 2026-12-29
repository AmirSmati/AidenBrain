import { useEffect, useState } from 'react'

function App(): React.JSX.Element {
  const [status, setStatus] = useState('checking...')
  useEffect(() => {
    window.api
      .health()
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('offline'))
  }, [])
  return (
    <>
      <h1>Backend: {status}</h1>
    </>
  )
}

export default App
