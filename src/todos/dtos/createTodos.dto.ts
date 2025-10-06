import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateTodoDto {

    @IsString()
    @MaxLength(30)
    @IsNotEmpty()
    title: string;

    @IsBoolean()
    @IsOptional()
    completed?: boolean = false;
}