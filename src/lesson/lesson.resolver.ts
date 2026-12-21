import { Args, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { LessonType } from "./lesson.type";
import { LessonService } from "./lesson.service";
import { CreateLessonInput } from "./lesson.input";
import { AssignStudentsToLessonInput } from "./assign-students-to-lesson.input";
import { Lesson } from "./lesson.entity";
import { StudentService } from "../student/student.service";

@Resolver(()=>LessonType)
export class LessonResolver{
    constructor(
        private lessonService: LessonService,
        private studentService: StudentService,
    ){}
    @Query(()=> LessonType, { nullable: true })
    // lesson(){
    //     return{
    //         id: 'qwretrt',
    //         name: 'Bio Class',
    //         startDate: new Date().toISOString(),
    //         endDate: new Date().toISOString(),
    //     }
    // }
    lesson(
        @Args('id') id: string,
    ){
        return this.lessonService.getLessonById(id);
    }

    @Query(()=>[LessonType])
    lessons(){
        return this.lessonService.getLessons();
    }

    @Mutation(()=> LessonType)
    createLesson(
        @Args('createLessonInput') createLessonInput: CreateLessonInput,
    ){

        return this.lessonService.createLesson(createLessonInput);
    }

    @Mutation(()=>LessonType)
    assignStudentsToLesson(
        @Args('assignStudentsToLessonInput')  assignStudentsToLessonInput: AssignStudentsToLessonInput
    ){
        const { lessonId, studentIds } = assignStudentsToLessonInput;
        return this.lessonService.assignStudentsToLesson(lessonId, studentIds);
    }

    @ResolveField()
    async students(@Parent() lesson: Lesson){
        // console.log(lesson)
        return this.studentService.getManyStudents(lesson.students);
    }

}