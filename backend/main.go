package main

import (
	"encoding/json"
	"io"
	"log"
	"math"
	"net/http"
)

type CalculationRequest struct {
	A         *float64 `json:"a"`
	B         *float64 `json:"b"`
	Operation string   `json:"operation"`
}

func calculateHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.Header().Set("Allow", "POST")
		writeJSON(w, http.StatusMethodNotAllowed, map[string]string{
			"error": "method not allowed",
		})
		return
	}

	var request CalculationRequest

	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()

	if err := decoder.Decode(&request); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "invalid request body",
		})
		return
	}

	if decoder.Decode(new(any)) != io.EOF {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "invalid request body",
		})
		return
	}

	if request.A == nil || request.B == nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "both operands are required",
		})
		return
	}

	result, err := Calculate(*request.A, *request.B, request.Operation)

	if err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": err.Error(),
		})
		return
	}

	if math.IsInf(result, 0) || math.IsNaN(result) {
		writeJSON(w, http.StatusBadRequest, map[string]string{
			"error": "result is out of range",
		})
		return
	}

	writeJSON(w, http.StatusOK, map[string]float64{
		"result": result,
	})
}

func writeJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func main() {
	http.HandleFunc("/api/calculate", calculateHandler)

	log.Println("Server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
