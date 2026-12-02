import { IsDecimal, IsInt, IsNumber, IsPositive, IsString, MinLength } from "class-validator";

export class CreateIcecreamDto {

    @IsString()
    @MinLength(3)
    nev: string;

    @IsInt()
    @IsPositive()
    meret: number;

    @IsInt()
    @IsPositive()
    ar: number;

    @IsNumber()
    gyumolcstartalom:number;



}
