import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostCreateWithoutAssignmentsInput } from './csp-schedule-post-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateOrConnectWithoutAssignmentsInput } from './csp-schedule-post-create-or-connect-without-assignments.input';
import { CspSchedulePostUpsertWithoutAssignmentsInput } from './csp-schedule-post-upsert-without-assignments.input';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { CspSchedulePostUpdateToOneWithWhereWithoutAssignmentsInput } from './csp-schedule-post-update-to-one-with-where-without-assignments.input';

@InputType()
export class CspSchedulePostUpdateOneWithoutAssignmentsNestedInput {

    @Field(() => CspSchedulePostCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspSchedulePostCreateWithoutAssignmentsInput)
    create?: CspSchedulePostCreateWithoutAssignmentsInput;

    @Field(() => CspSchedulePostCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspSchedulePostCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspSchedulePostCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspSchedulePostUpsertWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspSchedulePostUpsertWithoutAssignmentsInput)
    upsert?: CspSchedulePostUpsertWithoutAssignmentsInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    disconnect?: CspSchedulePostWhereInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    delete?: CspSchedulePostWhereInput;

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    connect?: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspSchedulePostUpdateToOneWithWhereWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspSchedulePostUpdateToOneWithWhereWithoutAssignmentsInput)
    update?: CspSchedulePostUpdateToOneWithWhereWithoutAssignmentsInput;
}
