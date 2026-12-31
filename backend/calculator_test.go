package main

import "testing"

func TestCalculate(t *testing.T) {
	tests := []struct {
		name      string
		a         float64
		b         float64
		operation string
		expected  float64
		wantError bool
	}{

		{"Addition", 10, 5, "add", 15, false},
		{"Subtraction", 10, 5, "subtract", 5, false},
		{"Multiplication", 10, 5, "multiply", 50, false},
		{"Division", 10, 5, "divide", 2, false},
		{"Decimal numbers", 2.5, 1.5, "add", 4, false},
		{"Negative numbers", -5, 2, "multiply", -10, false},
		{"Division by zero", 10, 0, "divide", 0, true},
		{"Invalid operation", 10, 5, "unknown", 0, true},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			result, err := Calculate(tt.a, tt.b, tt.operation)

			if (err != nil) != tt.wantError {
				t.Fatalf("expected error: %v, got: %v", tt.wantError, err)
			}

			if result != tt.expected {
				t.Errorf("expected %v, got: %v", tt.expected, result)
			}
		})
	}
}
