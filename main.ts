/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Mason
 * Created on: Nov 16
 * This program: Also, using the new standard of using a while (true) statement
*/

// setup
basic.showIcon(IconNames.Happy)

// loop forever
while (true) {

    let distance = robotbit.HoleUltrasonic(DigitalPin.P13, robotbit.ValueUnit.Centimeters)
    if (distance >= 10 || distance == 0)  {
        // Does this rotate only 90?
        let speed = 150 // Adjust to figure out how to rotate only 90 degrees
        robotbit.MotorRun(robotbit.Motors.M1A, speed)
        robotbit.MotorRun(robotbit.Motors.M1B, -speed)
        robotbit.MotorRun(robotbit.Motors.M2A, speed)
        robotbit.MotorRun(robotbit.Motors.M2B, -speed)
        basic.pause(1000) // Adjust to figure out how to rotate only 90 degrees
        robotbit.MotorStopAll()
    } else {
        // turn the motor 90 degrees?
        // basic.showIcon(IconNames.Yes)
        // robotbit.StepperTurn(robotbit.Steppers.M1, robotbit.Turns.T1B4)
        // basic.showIcon(IconNames.Happy)
        let speed = 150 // Adjust to figure out how to move 10 cm
        robotbit.MotorRun(robotbit.Motors.M1A, speed)
        robotbit.MotorRun(robotbit.Motors.M1B, speed)
        robotbit.MotorRun(robotbit.Motors.M2A, speed)
        robotbit.MotorRun(robotbit.Motors.M2B, speed)
        basic.pause(1000) // Adjust to figure out how to move 10 cm
        robotbit.MotorStopAll()
    }
    if (input.buttonIsPressed(Button.A)) {
        break
    }
}