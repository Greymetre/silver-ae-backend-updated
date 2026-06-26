/// <reference types="mongoose/types/models" />
import { Model } from "mongoose";
import { RoInventoryDocument } from '../../entities/Silver/roInventory';
import { CgInventoryDocument } from '../../entities/Silver/cgInventory';
import { RoOrderDocument } from '../../entities/Silver/roOrder';
import { CgOrderDocument } from '../../entities/Silver/cgOrder';
import { RoConsumptionDocument } from '../../entities/Silver/roConsumption';
import { CgConsumptionDocument } from '../../entities/Silver/cgConsumption';
export declare class UploadFilesHelper {
    static customFileName(req: any, file: any, cb: any): void;
    static destinationPath(req: any, file: any, cb: any): void;
    static RemoveFilesHelper(file: any): void;
}
export declare const RemoveFilesHelper: (file: string) => void;
export declare const PushNotification: (deviceToken: string, title: string, body: string, key: string) => Promise<any>;
export declare const calculateAverage: (numbers: any) => Promise<number>;
export declare const diff_weeks: (dt2: any, dt1: any) => number;
export declare const countOccurrences: () => Promise<void>;
export declare class CronHelper {
    private roOrderModel;
    private cgOrderModel;
    private roInventoryModel;
    private cgInventoryModel;
    private roConsumptionModel;
    private cgConsumptionModel;
    constructor(roOrderModel: Model<RoOrderDocument>, cgOrderModel: Model<CgOrderDocument>, roInventoryModel: Model<RoInventoryDocument>, cgInventoryModel: Model<CgInventoryDocument>, roConsumptionModel: Model<RoConsumptionDocument>, cgConsumptionModel: Model<CgConsumptionDocument>);
    dataXlsx(): Promise<any>;
    getIndianDate(date: any): Promise<any>;
    readDataInxlsxFile(): Promise<any>;
    addDataInxlsxFile(dataArray: any): Promise<any>;
    getAvgWeeklyConsumptionLY4M(roId: any, productId: any): Promise<number>;
    getAvgWeeklyConsumptionL12(roId: any, productId: any): Promise<number>;
    getAvgWeeklyConsumptionL3(roId: any, productId: any): Promise<number>;
    calculateRoSigma(): Promise<number>;
    updateValueInRoInventory(): Promise<void>;
    updateGrowthFactor(): Promise<void>;
    updateStatus(): Promise<void>;
}
