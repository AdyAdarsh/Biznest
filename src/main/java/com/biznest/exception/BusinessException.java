package com.biznest.exception;

import org.springframework.http.HttpStatus;

public class BusinessException extends ApiException {
    
    private static final long serialVersionUID = 1L;

    public BusinessException(String message) {
        super(message, HttpStatus.BAD_REQUEST, "BUSINESS_ERROR");
    }
    
    public BusinessException(String message, Throwable cause) {
        super(message, cause, HttpStatus.BAD_REQUEST);
    }
}