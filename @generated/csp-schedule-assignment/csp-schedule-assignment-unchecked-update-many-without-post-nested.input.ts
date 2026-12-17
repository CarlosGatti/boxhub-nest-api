import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutPostInput } from './csp-schedule-assignment-create-without-post.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutPostInput } from './csp-schedule-assignment-create-or-connect-without-post.input';
import { CspScheduleAssignmentUpsertWithWhereUniqueWithoutPostInput } from './csp-schedule-assignment-upsert-with-where-unique-without-post.input';
import { CspScheduleAssignmentCreateManyPostInputEnvelope } from './csp-schedule-assignment-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { CspScheduleAssignmentUpdateWithWhereUniqueWithoutPostInput } from './csp-schedule-assignment-update-with-where-unique-without-post.input';
import { CspScheduleAssignmentUpdateManyWithWhereWithoutPostInput } from './csp-schedule-assignment-update-many-with-where-without-post.input';
import { CspScheduleAssignmentScalarWhereInput } from './csp-schedule-assignment-scalar-where.input';

@InputType()
export class CspScheduleAssignmentUncheckedUpdateManyWithoutPostNestedInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutPostInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutPostInput)
    create?: Array<CspScheduleAssignmentCreateWithoutPostInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutPostInput>;

    @Field(() => [CspScheduleAssignmentUpsertWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpsertWithWhereUniqueWithoutPostInput)
    upsert?: Array<CspScheduleAssignmentUpsertWithWhereUniqueWithoutPostInput>;

    @Field(() => CspScheduleAssignmentCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyPostInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyPostInputEnvelope;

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

    @Field(() => [CspScheduleAssignmentUpdateWithWhereUniqueWithoutPostInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateWithWhereUniqueWithoutPostInput)
    update?: Array<CspScheduleAssignmentUpdateWithWhereUniqueWithoutPostInput>;

    @Field(() => [CspScheduleAssignmentUpdateManyWithWhereWithoutPostInput], {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateManyWithWhereWithoutPostInput)
    updateMany?: Array<CspScheduleAssignmentUpdateManyWithWhereWithoutPostInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleAssignmentScalarWhereInput)
    deleteMany?: Array<CspScheduleAssignmentScalarWhereInput>;
}
