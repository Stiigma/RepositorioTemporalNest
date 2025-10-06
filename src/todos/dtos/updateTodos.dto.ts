import { IsBoolean, IsOptional, IsString, MaxLength } from "class-validator";

export class UpdateTodoDto {

    @IsOptional()
    @IsString()
    @MaxLength(30)
    title?: string;

    @IsOptional()
    @IsBoolean()
    completed?: boolean;
}