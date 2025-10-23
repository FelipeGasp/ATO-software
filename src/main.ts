import { TrainFrotaI } from "./entities/TrainFrotaI";

class Main {
    public static async main(): Promise<void> {
        const dt = 0.50
        let time = 0
        const newTrain = new TrainFrotaI(true, 0.05);
        const simulation = setInterval(()=>{
            newTrain.accelerate(100, dt);
            console.log("Velocidade: ", newTrain.getCurrentSpeed().toFixed(2))
            console.log("Posição: ", newTrain.getPosition())
            time+=dt
        }, dt * 1000)
    }
}

Main.main();