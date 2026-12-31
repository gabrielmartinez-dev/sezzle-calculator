package main

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestCalculateHandler(t *testing.T) {
	tests := []struct {
		name           string
		method         string
		body           string
		expectedStatus int
		expectedBody   string
	}{
		{
			"Valid calculation",
			http.MethodPost,
			`{"a":10,"b":5,"operation":"multiply"}`,
			http.StatusOK,
			`{"result":50}`,
		},
		{
			"Division by zero",
			http.MethodPost,
			`{"a":10,"b":0,"operation":"divide"}`,
			http.StatusBadRequest,
			`{"error":"division by zero"}`,
		},
		{
			"Invalid operation",
			http.MethodPost,
			`{"a":10,"b":5,"operation":"unknown"}`,
			http.StatusBadRequest,
			`{"error":"invalid operation"}`,
		},
		{
			"Missing operand",
			http.MethodPost,
			`{"a":10,"operation":"add"}`,
			http.StatusBadRequest,
			`{"error":"both operands are required"}`,
		},
		{
			"Invalid JSON",
			http.MethodPost,
			`{"a":10,`,
			http.StatusBadRequest,
			`{"error":"invalid request body"}`,
		},
		{
			"Invalid data type",
			http.MethodPost,
			`{"a":"hello","b":5,"operation":"add"}`,
			http.StatusBadRequest,
			`{"error":"invalid request body"}`,
		},
		{
			"Unknown field",
			http.MethodPost,
			`{"a":10,"b":5,"operation":"add","extra":true}`,
			http.StatusBadRequest,
			`{"error":"invalid request body"}`,
		},
		{
			"Multiple JSON objects",
			http.MethodPost,
			`{"a":10,"b":5,"operation":"add"} {}`,
			http.StatusBadRequest,
			`{"error":"invalid request body"}`,
		},
		{
			"Result out of range",
			http.MethodPost,
			`{"a":1e308,"b":1e308,"operation":"multiply"}`,
			http.StatusBadRequest,
			`{"error":"result is out of range"}`,
		},
		{
			"Invalid HTTP method",
			http.MethodGet,
			"",
			http.StatusMethodNotAllowed,
			`{"error":"method not allowed"}`,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			request := httptest.NewRequest(
				tt.method,
				"/api/calculate",
				strings.NewReader(tt.body),
			)

			request.Header.Set("Content-Type", "application/json")

			recorder := httptest.NewRecorder()

			calculateHandler(recorder, request)

			if recorder.Code != tt.expectedStatus {
				t.Errorf(
					"expected status %d, got %d",
					tt.expectedStatus,
					recorder.Code,
				)
			}

			body := strings.TrimSpace(recorder.Body.String())

			if body != tt.expectedBody {
				t.Errorf(
					"expected body %s, got %s",
					tt.expectedBody,
					body,
				)
			}
		})
	}
}
