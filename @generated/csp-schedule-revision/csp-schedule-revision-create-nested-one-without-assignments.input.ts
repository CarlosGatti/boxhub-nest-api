import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutAssignmentsInput } from './csp-schedule-revision-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput } from './csp-schedule-revision-create-or-connect-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionCreateNestedOneWithoutAssignmentsInput {

    @Field(() => CspScheduleRevisionCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutAssignmentsInput)
    create?: CspScheduleRevisionCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
