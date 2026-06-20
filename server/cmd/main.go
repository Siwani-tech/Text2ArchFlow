package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"github.com/Siwani-tech/Text2ArchFlow.git/internal/llm"
	"github.com/Siwani-tech/Text2ArchFlow.git/internal/prompt"
)

type Request struct {
	Query string `json:"query"`
}

func ExtractJSON(s string) (string, error) {
	start := strings.Index(s, "{")
	end := strings.LastIndex(s, "}")

	if start == -1 || end == -1 || start >= end {
		return "", fmt.Errorf("invalid JSON format")
	}

	return s[start : end+1], nil
}

func generateHandler(w http.ResponseWriter, r *http.Request) {

	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusOK)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	var req Request
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Bad Request", 400)
		return
	}
	promptText := prompt.BuildPrompt(req.Query)
	aiResponse, err := llm.CallGemini(promptText)
	if err != nil {
		fmt.Println("Gemini error:", err)
		http.Error(w, "Gemini error", 500)
		return
	}
	clean, err := ExtractJSON(aiResponse)
	if err != nil {
		fmt.Println("JSON extraction error:", err)
		http.Error(w, "Bad AI JSON", 500)
		return
	}
	var final map[string]interface{}
	err = json.Unmarshal([]byte(clean), &final)
	if err != nil {
		http.Error(w, "Invalid JSON from AI", 500)
		return
	}
	json.NewEncoder(w).Encode(final)
}

func main() {
	http.HandleFunc("/generate", generateHandler)
	http.ListenAndServe(":8080", nil)
}
