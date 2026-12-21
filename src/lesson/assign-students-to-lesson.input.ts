import { Field, ID, InputType } from "@nestjs/graphql";
import { IsUUID } from "class-validator";

@InputType()
export class AssignStudentsToLessonInput{
    @IsUUID()
    @Field(()=>ID)
    lessonId: string;

    @IsUUID("4", { each: true }) //validate each of the array items with v4 of uuid
    @Field(()=>[ID])
    studentIds: string[];
}