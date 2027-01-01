package com.gridweaver.batterystate;

import org.springframework.stereotype.Service;

@Service
public class BatteryStateService {

    public BatteryState determineNextState(
            BatteryState currentState,
            BatteryEvent event) {

        switch (event) {

            case START_CHARGING:
                return BatteryState.CHARGING;

            case START_DISCHARGING:
                return BatteryState.DISCHARGING;

            case STOP:
                return BatteryState.IDLE;

            case ERROR:
                return BatteryState.FAULT;

            default:
                return currentState;
        }
    }

    public BatteryEvent determineEvent(double gridLoad) {

        if (gridLoad > 80) {
            return BatteryEvent.START_DISCHARGING;
        }

        return BatteryEvent.STOP;
    }
}
