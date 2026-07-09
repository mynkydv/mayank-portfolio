import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body
    console.log('Messages received:', JSON.stringify(messages))

    const response = await fetch('https://api.meshapi.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer rsk_01KX39XH945PPSAZHNMBW2YAKG`,
      },
      body: JSON.stringify({
        model: 'anthropic/claude-sonnet-4.6',
        messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    console.log('MeshAPI status:', response.status)
    const text = await response.text()
    console.log('MeshAPI response:', text)

    if (!text) {
      return res.status(500).json({ error: 'Empty response from MeshAPI' })
    }

    res.json(JSON.parse(text))
  } catch (error) {
    console.log('Error:', error.message)
    res.status(500).json({ error: error.message })
  }
})

app.listen(3000, () => console.log('Backend on http://localhost:3000'))