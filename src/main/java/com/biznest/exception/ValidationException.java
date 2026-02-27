package com.biznest.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;
import org.springframework.validation.FieldError;
import java.util.HashMap;
import java.util.Map;

@Getter
public class ValidationException extends ApiException {
    /**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	private final Map<String, String> validationErrors;
    
    public ValidationException(Map<String, String> validationErrors) {
        super("Validation failed", HttpStatus.BAD_REQUEST, "VALIDATION_ERROR");
        this.validationErrors = validationErrors;
    }
    
    public ValidationException(String field, String message) {
        super("Validation failed", HttpStatus.BAD_REQUEST, "VALIDATION_ERROR");
        this.validationErrors = new HashMap<>();
        this.validationErrors.put(field, message);
    }
    
    public static ValidationException fromFieldErrors(Iterable<FieldError> fieldErrors) {
        Map<String, String> errors = new HashMap<>();
        fieldErrors.forEach(error -> 
            errors.put(error.getField(), error.getDefaultMessage())
        );
        return new ValidationException(errors);
    }
}