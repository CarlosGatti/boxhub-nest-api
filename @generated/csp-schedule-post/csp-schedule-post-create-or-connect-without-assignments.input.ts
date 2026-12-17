import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateWithoutAssignmentsInput } from './csp-schedule-post-create-without-assignments.input';

@InputType()
export class CspSchedulePostCreateOrConnectWithoutAssignmentsInput {

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:false})
    @Type(() => CspSchedulePostWhereUniqueInput)
    where!: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspSchedulePostCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspSchedulePostCreateWithoutAssignmentsInput)
    create!: CspSchedulePostCreateWithoutAssignmentsInput;
}
