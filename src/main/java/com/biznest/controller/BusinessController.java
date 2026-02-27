package com.biznest.controller;

import com.biznest.dto.BusinessDTO;
import com.biznest.service.BusinessService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/businesses")
@RequiredArgsConstructor
@CrossOrigin(origins = { "http://localhost:3000", "http://localhost:5173" }, allowedHeaders = "*", methods = {
        RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE })
public class BusinessController {

    private final BusinessService businessService;

    @PostMapping
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<BusinessDTO> createBusiness(@RequestBody BusinessDTO businessDTO) {
        BusinessDTO created = businessService.createBusiness(businessDTO);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/owner/{ownerId}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<List<BusinessDTO>> getBusinessesByOwner(@PathVariable Long ownerId) {
        List<BusinessDTO> businesses = businessService.getBusinessesByOwner(ownerId);
        return ResponseEntity.ok(businesses);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('OWNER', 'MANAGER')")
    public ResponseEntity<BusinessDTO> getBusinessById(@PathVariable Long id) {
        BusinessDTO business = businessService.getBusinessById(id);
        return ResponseEntity.ok(business);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<BusinessDTO> updateBusiness(
            @PathVariable Long id,
            @RequestBody BusinessDTO businessDTO) {
        BusinessDTO updated = businessService.updateBusiness(id, businessDTO);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<Void> deleteBusiness(@PathVariable Long id) {
        businessService.deleteBusiness(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/my-business")
    @PreAuthorize("hasRole('MANAGER')")
    public ResponseEntity<BusinessDTO> getMyBusiness(java.security.Principal principal) {
        BusinessDTO business = businessService.getBusinessForManager(principal.getName());
        return ResponseEntity.ok(business);
    }

    @GetMapping
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<List<BusinessDTO>> getAllBusinesses() {
        List<BusinessDTO> businesses = businessService.getAllBusinesses();
        return ResponseEntity.ok(businesses);
    }
}