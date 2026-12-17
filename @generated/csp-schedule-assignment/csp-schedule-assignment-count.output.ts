import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleAssignmentCount {

    @Field(() => Int, {nullable:false})
    absences?: number;

    @Field(() => Int, {nullable:false})
    replacementsAsOriginal?: number;
}
