import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { StudentType } from "./student.type";
import { StudentService } from "./student.service";
import { CreateStudentInput } from "./create-student.input";
import { Query } from "@nestjs/graphql";

@Resolver(()=>StudentType)
export class StudentResolver{
    constructor(
        private studentService: StudentService,
    ){}

    @Query(()=>[StudentType])
    async students(){
        return this.studentService.getStudents();
    }

    @Query(()=> StudentType, { nullable: true })
    async student(
        @Args('id') id: string,
    ){
        return this.studentService.getStudentByID(id);
    }

    @Mutation(()=>StudentType)
    async createStudent(
        @Args('createStudentInput') createStudentInput: CreateStudentInput
    ){
        return this.studentService.createStudent(createStudentInput);
    }
}