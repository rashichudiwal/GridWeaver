package com.gridweaver.telemetry.dto;

import java.time.LocalDateTime;

public class TelemetryResponse {

    private Long id;
    private Long gridNodeId;
    private String nodeName;
    private double powerOutput;
    private double batteryLevel;
    private double gridLoad;
    private LocalDateTime timestamp;

    public TelemetryResponse(Long id, Long gridNodeId, String nodeName,
            double powerOutput, double batteryLevel,
            double gridLoad, LocalDateTime timestamp) {
        this.id = id;
        this.gridNodeId = gridNodeId;
        this.nodeName = nodeName;
        this.powerOutput = powerOutput;
        this.batteryLevel = batteryLevel;
        this.gridLoad = gridLoad;
        this.timestamp = timestamp;
    }

    public Long getId() {
        return id;
    }

    public Long getGridNodeId() {
        return gridNodeId;
    }

    public String getNodeName() {
        return nodeName;
    }

    public double getPowerOutput() {
        return powerOutput;
    }

    public double getBatteryLevel() {
        return batteryLevel;
    }

    public double getGridLoad() {
        return gridLoad;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }
}
