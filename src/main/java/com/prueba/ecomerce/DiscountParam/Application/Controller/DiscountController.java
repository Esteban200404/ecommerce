package com.prueba.ecomerce.DiscountParam.Application.Controller;

import com.prueba.ecomerce.DiscountParam.Application.DTO.DiscountParamRequest;
import com.prueba.ecomerce.DiscountParam.Application.DTO.DiscountParamResponse;
import com.prueba.ecomerce.DiscountParam.Application.Service.DiscountParamService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/discount")
@RequiredArgsConstructor
public class DiscountController {
    private final DiscountParamService discountParamService;

    @PostMapping("/create")
    public DiscountParamResponse create(@RequestBody DiscountParamRequest request){
        return discountParamService.create(request);
    }

    @PutMapping("/update/{id}")
    public DiscountParamResponse update(@RequestBody DiscountParamRequest request, @PathVariable Long id){
        return discountParamService.update(id,request);
    }

    @GetMapping("/get-all")
    public List<DiscountParamResponse> getAll(){
        return discountParamService.getAll();
    }
}
