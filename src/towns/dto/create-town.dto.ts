import { IsPositive, IsString, MinLength, IsInt, IsNumber } from "class-validator";

export class CreateTownDto {
    @IsString()
    @MinLength(2)
    name: string

    @IsInt()
    @IsPositive()
    population:number

    @IsNumber()
    @IsPositive()
    area:number
}
