import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostCreateWithoutAssignmentsInput } from './csp-schedule-post-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateOrConnectWithoutAssignmentsInput } from './csp-schedule-post-create-or-connect-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';

@InputType()
export class CspSchedulePostCreateNestedOneWithoutAssignmentsInput {

    @Field(() => CspSchedulePostCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspSchedulePostCreateWithoutAssignmentsInput)
    create?: CspSchedulePostCreateWithoutAssignmentsInput;

    @Field(() => CspSchedulePostCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspSchedulePostCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspSchedulePostCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    connect?: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;
}
