package com.gridweaver.telemetry.service;

import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.gridweaver.telemetry.model.Telemetry;

@Service
public class TelemetryService {

	@Async("taskExecutor")
    public void processTelemetry(Telemetry telemetry) {

		System.out.println(
		        "Virtual Thread: " + Thread.currentThread().isVirtual()
		    );
		
    	System.out.println(
    		 "Processing telemetry from node: " + telemetry.getGridNode().getNodeName()
    		);

        System.out.println(
            "Power Output: " + telemetry.getPowerOutput()
        );

        System.out.println(
            "Battery Level: " + telemetry.getBatteryLevel()
        );

        System.out.println(
            "Grid Load: " + telemetry.getGridLoad()
        );
    }
}
