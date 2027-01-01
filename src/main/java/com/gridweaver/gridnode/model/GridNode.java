package com.gridweaver.gridnode.model;

import java.time.LocalDateTime;
import com.gridweaver.batterystate.BatteryState;
import jakarta.persistence.*;

@Entity
@Table(name = "grid_nodes")
public class GridNode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nodeName;

    private String location;

	private String nodeType;

    private double powerOutput;

    private double batteryLevel;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "battery_state", nullable = false)
    private BatteryState batteryState = BatteryState.IDLE;
    
    private String status;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
    
    public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getNodeName() {
		return nodeName;
	}

	public void setNodeName(String nodeName) {
		this.nodeName = nodeName;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public String getNodeType() {
		return nodeType;
	}

	public void setNodeType(String nodeType) {
		this.nodeType = nodeType;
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

	public BatteryState getBatteryState() {
	    return batteryState;
	}

	public void setBatteryState(BatteryState batteryState) {
	    this.batteryState = batteryState;
	}
	
	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}

	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}

	@PrePersist
	protected void onCreate() {
	    createdAt = LocalDateTime.now();
	    updatedAt = LocalDateTime.now();
	}

	@PreUpdate
	protected void onUpdate() {
	    updatedAt = LocalDateTime.now();
	}
}
