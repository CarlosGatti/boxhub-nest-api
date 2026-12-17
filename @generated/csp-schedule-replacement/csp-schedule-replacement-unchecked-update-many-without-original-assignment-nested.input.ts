import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateWithoutOriginalAssignmentInput } from './csp-schedule-replacement-create-without-original-assignment.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput } from './csp-schedule-replacement-create-or-connect-without-original-assignment.input';
import { CspScheduleReplacementUpsertWithWhereUniqueWithoutOriginalAssignmentInput } from './csp-schedule-replacement-upsert-with-where-unique-without-original-assignment.input';
import { CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope } from './csp-schedule-replacement-create-many-original-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleReplacementWhereUniqueInput } from './csp-schedule-replacement-where-unique.input';
import { CspScheduleReplacementUpdateWithWhereUniqueWithoutOriginalAssignmentInput } from './csp-schedule-replacement-update-with-where-unique-without-original-assignment.input';
import { CspScheduleReplacementUpdateManyWithWhereWithoutOriginalAssignmentInput } from './csp-schedule-replacement-update-many-with-where-without-original-assignment.input';
import { CspScheduleReplacementScalarWhereInput } from './csp-schedule-replacement-scalar-where.input';

@InputType()
export class CspScheduleReplacementUncheckedUpdateManyWithoutOriginalAssignmentNestedInput {

    @Field(() => [CspScheduleReplacementCreateWithoutOriginalAssignmentInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateWithoutOriginalAssignmentInput)
    create?: Array<CspScheduleReplacementCreateWithoutOriginalAssignmentInput>;

    @Field(() => [CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput], {nullable:true})
    @Type(() => CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput)
    connectOrCreate?: Array<CspScheduleReplacementCreateOrConnectWithoutOriginalAssignmentInput>;

    @Field(() => [CspScheduleReplacementUpsertWithWhereUniqueWithoutOriginalAssignmentInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpsertWithWhereUniqueWithoutOriginalAssignmentInput)
    upsert?: Array<CspScheduleReplacementUpsertWithWhereUniqueWithoutOriginalAssignmentInput>;

    @Field(() => CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope)
    createMany?: CspScheduleReplacementCreateManyOriginalAssignmentInputEnvelope;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleReplacementWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleReplacementWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleReplacementUpdateWithWhereUniqueWithoutOriginalAssignmentInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateWithWhereUniqueWithoutOriginalAssignmentInput)
    update?: Array<CspScheduleReplacementUpdateWithWhereUniqueWithoutOriginalAssignmentInput>;

    @Field(() => [CspScheduleReplacementUpdateManyWithWhereWithoutOriginalAssignmentInput], {nullable:true})
    @Type(() => CspScheduleReplacementUpdateManyWithWhereWithoutOriginalAssignmentInput)
    updateMany?: Array<CspScheduleReplacementUpdateManyWithWhereWithoutOriginalAssignmentInput>;

    @Field(() => [CspScheduleReplacementScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleReplacementScalarWhereInput)
    deleteMany?: Array<CspScheduleReplacementScalarWhereInput>;
}
