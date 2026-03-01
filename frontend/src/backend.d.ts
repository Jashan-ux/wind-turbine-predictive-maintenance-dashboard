import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface SensorReading {
    rpm: number;
    vibration: number;
    powerEfficiency: number;
    reactivePowerRatio: number;
    turbulenceIntensity: number;
    timestamp: Timestamp;
    gearboxTemp: number;
    drivetrainRatio: number;
    phaseCurrent: number;
}
export interface MaintenanceAction {
    action: string;
    downtimeHours: number;
    cost: number;
    notes: string;
    timestamp: Timestamp;
}
export interface FleetMetrics {
    roi: number;
    costAvoidance: number;
    totalSavings: number;
    falseAlarmCosts: number;
    confusionMatrix: {
        falsePositive: bigint;
        trueNegative: bigint;
        falseNegative: bigint;
        truePositive: bigint;
    };
    rocAuc: number;
    prAuc: number;
}
export interface TurbineMetrics {
    id: string;
    remainingUsefulLife: number;
    failureProbability: number;
    maintenanceEvents: Array<MaintenanceAction>;
    healthScore: number;
    sensorReadings: Array<SensorReading>;
    shapContributions: Array<number>;
    riskLevel: string;
}
export interface UserProfile {
    name: string;
    role: string;
    email: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addSensorReading(id: string, reading: SensorReading): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignRole(user: Principal, role: UserRole): Promise<void>;
    getAllTurbines(): Promise<Array<TurbineMetrics>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFleetMetrics(): Promise<FleetMetrics>;
    getMaintenanceHistory(id: string): Promise<Array<MaintenanceAction>>;
    getTurbine(id: string): Promise<TurbineMetrics>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initializeTurbine(id: string): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    logMaintenanceAction(id: string, action: MaintenanceAction): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateTurbineStatus(id: string, healthScore: number, riskLevel: string, failureProbability: number, remainingUsefulLife: number, shapContributions: Array<number>): Promise<void>;
}
