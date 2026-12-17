import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutAssignmentsInput } from './csp-schedule-revision-create-without-assignments.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutAssignmentsInput)
    create!: CspScheduleRevisionCreateWithoutAssignmentsInput;
}
