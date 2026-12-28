package com.gridweaver.telemetry.controller;

import org.springframework.web.bind.annotation.*;

import com.gridweaver.telemetry.model.Telemetry;

@RestController
@RequestMapping("/api/telemetry")
public class TelemetryController {

    @PostMapping
    public String receiveTelemetry(@RequestBody Telemetry telemetry) {

        return "Telemetry received from node: " + telemetry.getNodeId();
    }
}