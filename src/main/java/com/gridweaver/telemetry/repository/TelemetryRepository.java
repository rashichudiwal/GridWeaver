
package com.gridweaver.telemetry.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.gridweaver.telemetry.model.Telemetry;

public interface TelemetryRepository extends JpaRepository<Telemetry, Long> {

}

