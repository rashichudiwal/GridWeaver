
package com.gridweaver.telemetry.controller;

import java.time.LocalDateTime;

import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import com.gridweaver.telemetry.model.Telemetry;
import com.gridweaver.telemetry.repository.TelemetryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.gridweaver.gridnode.repository.GridNodeRepository;
import com.gridweaver.gridnode.model.GridNode;
import com.gridweaver.telemetry.dto.TelemetryResponse;
import org.springframework.transaction.annotation.Transactional;
import com.gridweaver.telemetry.service.TelemetryService;
import com.gridweaver.batterystate.BatteryStateService;
import com.gridweaver.batterystate.BatteryEvent;
import com.gridweaver.batterystate.BatteryState;
import java.util.List;

@RestController
@RequestMapping("/api/telemetry")
public class TelemetryController {

	private final TelemetryRepository telemetryRepository;
	private final GridNodeRepository gridNodeRepository;
	private final TelemetryService telemetryService;
	private final BatteryStateService batteryStateService;

	public TelemetryController(
	        TelemetryRepository telemetryRepository,
	        GridNodeRepository gridNodeRepository,
	        TelemetryService telemetryService,
	        BatteryStateService batteryStateService) {

	    this.telemetryRepository = telemetryRepository;
	    this.gridNodeRepository = gridNodeRepository;
	    this.telemetryService = telemetryService;
	    this.batteryStateService = batteryStateService;
	}
    
    @PreAuthorize("hasAnyRole(T(com.gridweaver.security.Roles).ADMIN, T(com.gridweaver.security.Roles).OPERATOR)")
    @PostMapping
    public String receiveTelemetry(@RequestBody Telemetry telemetry) {

        GridNode gridNode = gridNodeRepository.findByNodeName(
                telemetry.getGridNode().getNodeName()
        ).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Grid node not found"
        ));

        telemetry.setGridNode(gridNode);
        telemetry.setTimestamp(LocalDateTime.now());

        Telemetry savedTelemetry = telemetryRepository.save(telemetry);
        
        telemetryService.processTelemetry(savedTelemetry);
        BatteryEvent event = batteryStateService.determineEvent(
                savedTelemetry.getGridLoad()
        );

        BatteryState nextState = batteryStateService.determineNextState(
                savedTelemetry.getGridNode().getBatteryState(),
                event
        );

        gridNode.setBatteryState(nextState);
        gridNodeRepository.save(gridNode);
        
        System.out.println("Battery Event: " + event);
        System.out.println("Battery State: " + nextState);
        
        return "Telemetry saved successfully with ID: " + savedTelemetry.getId();
    }
    
    @Transactional(readOnly = true)
    @PreAuthorize("hasAnyRole(T(com.gridweaver.security.Roles).ADMIN, T(com.gridweaver.security.Roles).OPERATOR)")
    @GetMapping
    public List<TelemetryResponse> getAllTelemetry() {
        return telemetryRepository.findAll()
                .stream()
                .map(telemetry -> new TelemetryResponse(
                        telemetry.getId(),
                        telemetry.getGridNode().getId(),
                        telemetry.getGridNode().getNodeName(),
                        telemetry.getPowerOutput(),
                        telemetry.getBatteryLevel(),
                        telemetry.getGridLoad(),
                        telemetry.getTimestamp()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    @PreAuthorize("hasAnyRole(T(com.gridweaver.security.Roles).ADMIN, T(com.gridweaver.security.Roles).OPERATOR)")
    @GetMapping("/{id}")
    public TelemetryResponse getTelemetryById(@PathVariable Long id) {

        Telemetry telemetry = telemetryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Telemetry record not found"));

        return new TelemetryResponse(
                telemetry.getId(),
                telemetry.getGridNode().getId(),
                telemetry.getGridNode().getNodeName(),
                telemetry.getPowerOutput(),
                telemetry.getBatteryLevel(),
                telemetry.getGridLoad(),
                telemetry.getTimestamp()
        );
    }
    
    @Transactional
    @PreAuthorize("hasRole(T(com.gridweaver.security.Roles).ADMIN)")
    @PutMapping("/{id}")
    public TelemetryResponse updateTelemetry(
            @PathVariable Long id,
            @RequestBody Telemetry updatedTelemetry) {

        Telemetry existingTelemetry = telemetryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Telemetry record not found"));

        GridNode gridNode = gridNodeRepository.findByNodeName(
                updatedTelemetry.getGridNode().getNodeName()
        ).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Grid node not found"
        ));

        existingTelemetry.setGridNode(gridNode);
        existingTelemetry.setPowerOutput(updatedTelemetry.getPowerOutput());
        existingTelemetry.setBatteryLevel(updatedTelemetry.getBatteryLevel());
        existingTelemetry.setGridLoad(updatedTelemetry.getGridLoad());

        Telemetry savedTelemetry = telemetryRepository.save(existingTelemetry);

        return new TelemetryResponse(
                savedTelemetry.getId(),
                savedTelemetry.getGridNode().getId(),
                savedTelemetry.getGridNode().getNodeName(),
                savedTelemetry.getPowerOutput(),
                savedTelemetry.getBatteryLevel(),
                savedTelemetry.getGridLoad(),
                savedTelemetry.getTimestamp()
        );
    }
    
    @PreAuthorize("hasRole(T(com.gridweaver.security.Roles).ADMIN)")
    @DeleteMapping("/{id}")
    public String deleteTelemetry(@PathVariable Long id) {

        if (!telemetryRepository.existsById(id)) {
            throw new org.springframework.web.server.ResponseStatusException(
                    org.springframework.http.HttpStatus.NOT_FOUND,
                    "Telemetry record not found"
            );
        }

        telemetryRepository.deleteById(id);

        return "Telemetry record deleted successfully";
    }
}
