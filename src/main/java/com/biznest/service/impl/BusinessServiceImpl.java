package com.biznest.service.impl;

import com.biznest.dto.BusinessDTO;
import com.biznest.exception.BusinessException;
import com.biznest.exception.ResourceNotFoundException;
import com.biznest.model.Business;
import com.biznest.model.User;
import com.biznest.repository.BusinessRepository;
import com.biznest.repository.UserRepository;
import com.biznest.service.BusinessService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class BusinessServiceImpl implements BusinessService {

    private final BusinessRepository businessRepository;

    private final UserRepository userRepository;
    private final com.biznest.repository.ManagerAssignmentRepository managerAssignmentRepository;

    @Override
    public BusinessDTO createBusiness(BusinessDTO businessDTO) {
        User owner = userRepository.findById(businessDTO.getOwnerId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", businessDTO.getOwnerId()));

        String role = owner.getRole();
        if (!role.equals("OWNER") && !role.equals("ROLE_OWNER")) {
            throw new BusinessException("Only users with OWNER role can create businesses. Current role: " + role);
        }

        Business business = new Business();
        business.setBusinessName(businessDTO.getBusinessName());
        business.setBusinessType(businessDTO.getBusinessType());
        business.setDescription(businessDTO.getDescription());
        business.setStatus(businessDTO.getStatus() != null ? businessDTO.getStatus() : "ACTIVE");
        business.setOwner(owner);

        Business savedBusiness = businessRepository.save(business);
        return convertToDTO(savedBusiness);
    }

    @Override
    public BusinessDTO updateBusiness(Long id, BusinessDTO businessDTO) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", id));

        // Check if business belongs to the owner trying to update it
        if (!business.getOwner().getUserId().equals(businessDTO.getOwnerId())) {
            throw new BusinessException("You can only update your own businesses");
        }

        business.setBusinessName(businessDTO.getBusinessName());
        business.setBusinessType(businessDTO.getBusinessType());
        business.setDescription(businessDTO.getDescription());
        business.setStatus(businessDTO.getStatus());

        Business updatedBusiness = businessRepository.save(business);
        return convertToDTO(updatedBusiness);
    }

    @Override
    public void deleteBusiness(Long id) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", id));

        if (business.getStatus().equals("INACTIVE")) {
            throw new BusinessException("Business is already inactive");
        }

        business.setStatus("INACTIVE");
        businessRepository.save(business);
    }

    @Override
    @Transactional(readOnly = true)
    public BusinessDTO getBusinessById(Long id) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Business", "id", id));

        if (business.getStatus().equals("INACTIVE")) {
            throw new BusinessException("Business is inactive");
        }

        return convertToDTO(business);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusinessDTO> getAllBusinesses() {
        return businessRepository.findAll().stream()
                .filter(business -> business.getStatus().equals("ACTIVE"))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusinessDTO> getBusinessesByOwner(Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", ownerId));

        if (!owner.getRole().equals("OWNER")) {
            throw new BusinessException("User is not an owner");
        }

        return businessRepository.findByOwnerUserId(ownerId).stream()
                .filter(business -> business.getStatus().equals("ACTIVE"))
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public long countBusinessesByOwner(Long ownerId) {
        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", ownerId));

        if (!owner.getRole().equals("OWNER")) {
            throw new BusinessException("User is not an owner");
        }

        return businessRepository.countByOwnerUserId(ownerId);
    }

    @Override
    @Transactional(readOnly = true)
    public BusinessDTO getBusinessForManager(String managerEmail) {
        User manager = userRepository.findByEmail(managerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", managerEmail));

        com.biznest.model.ManagerAssignment assignment = managerAssignmentRepository
                .findFirstByManagerUserId(manager.getUserId())
                .orElseThrow(() -> new BusinessException("User is not assigned to any business"));

        return convertToDTO(assignment.getBusiness());
    }

    private BusinessDTO convertToDTO(Business business) {
        BusinessDTO dto = new BusinessDTO();
        dto.setBusinessId(business.getBusinessId());
        dto.setBusinessName(business.getBusinessName());
        dto.setBusinessType(business.getBusinessType());
        dto.setDescription(business.getDescription());
        dto.setStatus(business.getStatus());
        dto.setCreatedAt(business.getCreatedAt());
        dto.setOwnerId(business.getOwner().getUserId());
        dto.setOwnerName(business.getOwner().getName());
        return dto;
    }
}