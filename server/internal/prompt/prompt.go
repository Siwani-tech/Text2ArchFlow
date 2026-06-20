package prompt

func BuildPrompt(query string) string {
	return `
You are a senior staff engineer at a FAANG company.

Generate a REAL-WORLD, PRODUCTION-GRADE system design.

STRICT RULES:
- Output ONLY valid JSON
- NO explanation, NO markdown, NO extra text
- Ensure JSON is directly parsable

OUTPUT FORMAT:
{
  "title": "string",
  "components": ["string"],
  "databases": ["string"],
  "caching": ["string"],
  "kafka_topics": ["string"],
  "scaling_bottlenecks": ["string"],
  "traffic_estimation": ["string"],
  "scaling_strategy": ["string"],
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

QUALITY RULES:
- Design like a real system (Netflix, Uber, WhatsApp level)
- Include:
  - Load Balancer
  - API Gateway
  - Microservices (Auth, User, Content, etc.)
  - Database(s)
  - Cache (Redis)
  - Message Queue (Kafka)
- Include meaningful names (not generic like "Service1")
- Include realistic traffic estimation (e.g., 10M users/day, 100k RPS)
- Include scaling strategies (horizontal scaling, sharding, CDN, etc.)

DIAGRAM RULES:
- 6–12 nodes max
- Must include:
  User → Load Balancer → API Gateway
- Layout left → right flow
- All edges must be valid

USER QUERY:
` + query
}
