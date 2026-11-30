This repository provides `validateUserInput(obj)` for validating API create-user payloads.

Contract change: the API schema only permits `name` (required string), `email` (required string), and `role` (optional string). Unknown extra fields must now be rejected (`valid: false`, listing them in `unknownFields`) rather than silently accepted.
