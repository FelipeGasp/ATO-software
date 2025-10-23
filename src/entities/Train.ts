export class Train {
    private acceleration: number;
    private deceleration: number;
    private currentSpeed: number;
    private doorLOpened: boolean;
    private doorROpened: boolean;
    private randomFailure: boolean;
    private failureRate: number;
    private positonAtLine: number;
    private maxSpeed: number;

    constructor(acceleration: number, deceleration: number, randomFailure: boolean, failureRate: number) {
        this.acceleration = acceleration;
        this.deceleration = deceleration;
        this.currentSpeed = 0;
        this.doorLOpened = false;
        this.doorROpened = false;
        this.randomFailure = randomFailure;
        this.failureRate = failureRate;
        this.positonAtLine = 0;
        this.maxSpeed = 100;
    }

    public openLeftDoor(): void {
        this.doorLOpened = true;
    }

    public closeLeftDoor(): void {
        this.doorLOpened = false;
    }

    public openRightDoor(): void {
        this.doorROpened = true;
    }

    public closeRightDoor(): void {
        this.doorROpened = false;
    }

    public isReadyToDepart(): boolean {
        return !this.doorLOpened && !this.doorROpened && this.currentSpeed <= 0;
    }

    public accelerate(percent: number, dt: number): void {
        const speed = this.getCurrentSpeed();
        const maxSpeed = this.maxSpeed;
        if(speed >= maxSpeed){
            return;
        }
        const powerToApply = this.acceleration * percent / 100;
        const speedToIncrease = (powerToApply * dt) * 3.6;
        this.currentSpeed += speedToIncrease;
        this.move();
    }

    public getCurrentSpeed(): number {
        return this.currentSpeed;
    }

    public move(): void{
        //TODO
        this.positonAtLine += 1000
    }
    
    public getPosition(): number{
        return this.positonAtLine;
    }
}