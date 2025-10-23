import { Train } from "./Train";

export class TrainFrotaJ extends Train {
    constructor(randomFailure: boolean, failureRate: number) {
        super(1.12, 1.2, randomFailure, failureRate);
    }
}