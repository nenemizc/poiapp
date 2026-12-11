import { IsInt, IsNumber, IsPositive, IsString, Min, Max, MinLength } from "class-validator";

export class CreatePoisDto {
    @IsString()
    @MinLength(3)
    name:string
    @IsInt()
    typeId:number
    @IsInt()
    townId:number
    @IsNumber()
    @Min(-90)
    @Max(90)
    latitude:number
    @IsNumber()
    @Min(-180)
    @Max(180)
    longitude:number
}
