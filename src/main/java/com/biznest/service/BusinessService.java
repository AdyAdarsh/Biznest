package com.biznest.service;

import com.biznest.dto.BusinessDTO;
import java.util.List;

public interface BusinessService {
    BusinessDTO createBusiness(BusinessDTO businessDTO);

    BusinessDTO updateBusiness(Long id, BusinessDTO businessDTO);

    void deleteBusiness(Long id);

    BusinessDTO getBusinessById(Long id);

    List<BusinessDTO> getAllBusinesses();

    List<BusinessDTO> getBusinessesByOwner(Long ownerId);

    long countBusinessesByOwner(Long ownerId);

    BusinessDTO getBusinessForManager(String managerEmail);
}