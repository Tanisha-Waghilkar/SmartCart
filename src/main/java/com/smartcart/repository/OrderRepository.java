package com.smartcart.repository;

import com.smartcart.entity.Order;
import com.smartcart.entity.User;
import com.smartcart.enums.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUser(User user);

    List<Order> findByOrderStatus(OrderStatus orderStatus);

}