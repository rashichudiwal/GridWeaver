package com.gridweaver.telemetry.model;

import java.time.LocalDateTime;

public class Telemetry {

    private String nodeId;
    private double powerOutput;
    private double batteryLevel;
    private double gridLoad;
    private LocalDateTime timestamp;
    
	public String getNodeId() {
		return nodeId;
	}
	public void setNodeId(String nodeId) {
		this.nodeId = nodeId;
	}
	public double getPowerOutput() {
		return powerOutput;
	}
	public void setPowerOutput(double powerOutput) {
		this.powerOutput = powerOutput;
	}
	public double getBatteryLevel() {
		return batteryLevel;
	}
	public void setBatteryLevel(double batteryLevel) {
		this.batteryLevel = batteryLevel;
	}
	public double getGridLoad() {
		return gridLoad;
	}
	public void setGridLoad(double gridLoad) {
		this.gridLoad = gridLoad;
	}
	public LocalDateTime getTimestamp() {
		return timestamp;
	}
	public void setTimestamp(LocalDateTime timestamp) {
		this.timestamp = timestamp;
	}

}
