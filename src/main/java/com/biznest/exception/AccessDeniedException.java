package com.biznest.exception;

import org.springframework.http.HttpStatus;

public class AccessDeniedException extends ApiException {
    
    /**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	public AccessDeniedException(String message) {
        super(message, HttpStatus.FORBIDDEN, "ACCESS_DENIED");
    }
    
    public AccessDeniedException() {
        super("You don't have permission to access this resource", 
              HttpStatus.FORBIDDEN, "ACCESS_DENIED");
    }
}