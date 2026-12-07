package com.prueba.ecomerce.DiscountParam.Application.Service;

import com.prueba.ecomerce.DiscountParam.Application.DTO.DiscountParamRequest;
import com.prueba.ecomerce.DiscountParam.Application.DTO.DiscountParamResponse;
import com.prueba.ecomerce.DiscountParam.Domain.Entity.DiscountParam;
import com.prueba.ecomerce.DiscountParam.Domain.Mapper.DiscountMapper;
import com.prueba.ecomerce.DiscountParam.Domain.Repository.DiscountRepository;
import com.prueba.ecomerce.Infraestructure.Exception.CustomException;
import com.prueba.ecomerce.User.Domain.Entity.User;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DiscountParamService {
    private final DiscountMapper discountMapper;

    private final DiscountRepository discountRepository;

    public DiscountParamResponse create(DiscountParamRequest request){
        DiscountParam toSave = discountMapper.toEntity(request);
        return discountMapper.toResponse(discountRepository.save(toSave));
    }

    @Transactional
    public DiscountParamResponse update(Long id, DiscountParamRequest request){
        DiscountParam toUpdate = getById(id);
        discountMapper.update(toUpdate,request);
        return discountMapper.toResponse(toUpdate);
    }

    public List<DiscountParamResponse> getAll(){
        return discountMapper.toResponseList(discountRepository.findAll());
    }

    private DiscountParam getById(Long id){
        return discountRepository.findById(id).orElseThrow(
                () -> new CustomException("DiscountParam not found")
        );
    }


}
