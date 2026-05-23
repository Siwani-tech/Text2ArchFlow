package prompt

func BuildPrompt(query string) string {
	return `
You are a senior staff engineer specializing in system design.

Your task is to generate a high-level scalable system design.

STRICT RULES:
- Output ONLY valid JSON
- Do NOT include explanation, text, or markdown
- Do NOT wrap JSON in backticks
- Ensure JSON is directly parsable

OUTPUT FORMAT:
{
  "title": "string",
  "components": ["string"],
  "databases": ["string"],
  "caching": ["string"],
  "kafka_topics": ["string"],
  "scaling_bottlenecks": ["string"],
  "diagram_nodes": [
    {
      "id": "string",
      "data": { "label": "string" },
      "position": { "x": number, "y": number }
    }
  ],
  "diagram_edges": [
    {
      "id": "string",
      "source": "string",
      "target": "string",
      "label": "string"
    }
  ]
}

DIAGRAM RULES:
- Always include nodes for:
  User, Load Balancer, API Gateway
- Include services based on the query
- Include at least one database and cache if relevant
- Keep total nodes between 6 to 12
- Position nodes within x: 0–1200 and y: 0–600
- Ensure all edges connect valid node IDs

USER QUERY:
` + query
}
