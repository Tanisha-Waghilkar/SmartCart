package com.smartcart.repository;

import com.smartcart.entity.Role;
import com.smartcart.enums.RoleType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByRoleName(RoleType roleType);

}