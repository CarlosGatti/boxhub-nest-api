import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutAssignmentsInput } from './csp-schedule-revision-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput } from './csp-schedule-revision-create-or-connect-without-assignments.input';
import { CspScheduleRevisionUpsertWithoutAssignmentsInput } from './csp-schedule-revision-upsert-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateToOneWithWhereWithoutAssignmentsInput } from './csp-schedule-revision-update-to-one-with-where-without-assignments.input';

@InputType()
export class CspScheduleRevisionUpdateOneRequiredWithoutAssignmentsNestedInput {

    @Field(() => CspScheduleRevisionCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutAssignmentsInput)
    create?: CspScheduleRevisionCreateWithoutAssignmentsInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspScheduleRevisionUpsertWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithoutAssignmentsInput)
    upsert?: CspScheduleRevisionUpsertWithoutAssignmentsInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateToOneWithWhereWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpdateToOneWithWhereWithoutAssignmentsInput)
    update?: CspScheduleRevisionUpdateToOneWithWhereWithoutAssignmentsInput;
}
