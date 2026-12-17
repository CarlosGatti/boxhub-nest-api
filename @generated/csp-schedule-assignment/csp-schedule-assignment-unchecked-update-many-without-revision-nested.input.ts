import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutRevisionInput } from './csp-schedule-assignment-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutRevisionInput } from './csp-schedule-assignment-create-or-connect-without-revision.input';
import { CspScheduleAssignmentUpsertWithWhereUniqueWithoutRevisionInput } from './csp-schedule-assignment-upsert-with-where-unique-without-revision.input';
import { CspScheduleAssignmentCreateManyRevisionInputEnvelope } from './csp-schedule-assignment-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { CspScheduleAssignmentUpdateWithWhereUniqueWithoutRevisionInput } from './csp-schedule-assignment-update-with-where-unique-without-revision.input';
import { CspScheduleAssignmentUpdateManyWithWhereWithoutRevisionInput } from './csp-schedule-assignment-update-many-with-where-without-revision.input';
import { CspScheduleAssignmentScalarWhereInput } from './csp-schedule-assignment-scalar-where.input';

@InputType()
export class CspScheduleAssignmentUncheckedUpdateManyWithoutRevisionNestedInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutRevisionInput)
    create?: Array<CspScheduleAssignmentCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutRevisionInput>;

    @Field(() => [CspScheduleAssignmentUpsertWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpsertWithWhereUniqueWithoutRevisionInput)
    upsert?: Array<CspScheduleAssignmentUpsertWithWhereUniqueWithoutRevisionInput>;

    @Field(() => CspScheduleAssignmentCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleAssignmentUpdateWithWhereUniqueWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateWithWhereUniqueWithoutRevisionInput)
    update?: Array<CspScheduleAssignmentUpdateWithWhereUniqueWithoutRevisionInput>;

    @Field(() => [CspScheduleAssignmentUpdateManyWithWhereWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateManyWithWhereWithoutRevisionInput)
    updateMany?: Array<CspScheduleAssignmentUpdateManyWithWhereWithoutRevisionInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAssignmentScalarWhereInput)
    deleteMany?: Array<CspScheduleAssignmentScalarWhereInput>;
}
