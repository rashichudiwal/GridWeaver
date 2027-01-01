package com.gridweaver.telemetry.config;

import java.util.concurrent.Executor;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.scheduling.annotation.EnableAsync;

@Configuration
public class VirtualThreadConfig {

    @Bean(name = "taskExecutor")
    public Executor taskExecutor() {
        return java.util.concurrent.Executors
                .newVirtualThreadPerTaskExecutor();
    }
}
