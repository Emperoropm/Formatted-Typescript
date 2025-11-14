import { IsNumber, IsPositive, IsNotEmpty, IsString,IsOptional,MinLength } from "class-validator";

export class Logbook {
    
    id?: number
    @IsNumber()
    @IsPositive({ message: "Unit must be positive" })
    unit_no?: number;

    @IsNotEmpty({ message: "Topic must not be empty" })
    @IsString({ message: "Topic Must be string" })
    @MinLength(3,{message:"Topic must be more then 3 characters"})
    topic?: string;

    @IsString({message:"Must be String"})
    @IsNotEmpty({ message: "Teaching learning must not be empty" })

    teaching_learning_activites?: string;

    @IsString({message:"Must be String"})
    teaching_materials?: string;

    @IsNumber()
    @IsPositive({ message: "Number of student must be positive" })
    no_of_students?: number;

    @IsOptional()
    remarks?: string;
    constructor(id: number, unit_no: number, topic: string, teaching_learning_activites: string, teaching_materials: string, no_of_students: number, remarks: string) {
        this.unit_no = unit_no;
        this.remarks = remarks;
        this.teaching_learning_activites = teaching_learning_activites;
        this.teaching_materials = teaching_materials;
        this.topic = topic;
        this.no_of_students = no_of_students;
        this.id = id;
    }
};