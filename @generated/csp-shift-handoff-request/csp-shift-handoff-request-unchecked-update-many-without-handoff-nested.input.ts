import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateWithoutHandoffInput } from './csp-shift-handoff-request-create-without-handoff.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput } from './csp-shift-handoff-request-create-or-connect-without-handoff.input';
import { CspShiftHandoffRequestUpsertWithWhereUniqueWithoutHandoffInput } from './csp-shift-handoff-request-upsert-with-where-unique-without-handoff.input';
import { CspShiftHandoffRequestCreateManyHandoffInputEnvelope } from './csp-shift-handoff-request-create-many-handoff-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { CspShiftHandoffRequestUpdateWithWhereUniqueWithoutHandoffInput } from './csp-shift-handoff-request-update-with-where-unique-without-handoff.input';
import { CspShiftHandoffRequestUpdateManyWithWhereWithoutHandoffInput } from './csp-shift-handoff-request-update-many-with-where-without-handoff.input';
import { CspShiftHandoffRequestScalarWhereInput } from './csp-shift-handoff-request-scalar-where.input';

@InputType()
export class CspShiftHandoffRequestUncheckedUpdateManyWithoutHandoffNestedInput {

    @Field(() => [CspShiftHandoffRequestCreateWithoutHandoffInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateWithoutHandoffInput)
    create?: Array<CspShiftHandoffRequestCreateWithoutHandoffInput>;

    @Field(() => [CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput)
    connectOrCreate?: Array<CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput>;

    @Field(() => [CspShiftHandoffRequestUpsertWithWhereUniqueWithoutHandoffInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestUpsertWithWhereUniqueWithoutHandoffInput)
    upsert?: Array<CspShiftHandoffRequestUpsertWithWhereUniqueWithoutHandoffInput>;

    @Field(() => CspShiftHandoffRequestCreateManyHandoffInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateManyHandoffInputEnvelope)
    createMany?: CspShiftHandoffRequestCreateManyHandoffInputEnvelope;

    @Field(() => [CspShiftHandoffRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>>;

    @Field(() => [CspShiftHandoffRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>>;

    @Field(() => [CspShiftHandoffRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>>;

    @Field(() => [CspShiftHandoffRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>>;

    @Field(() => [CspShiftHandoffRequestUpdateWithWhereUniqueWithoutHandoffInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestUpdateWithWhereUniqueWithoutHandoffInput)
    update?: Array<CspShiftHandoffRequestUpdateWithWhereUniqueWithoutHandoffInput>;

    @Field(() => [CspShiftHandoffRequestUpdateManyWithWhereWithoutHandoffInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestUpdateManyWithWhereWithoutHandoffInput)
    updateMany?: Array<CspShiftHandoffRequestUpdateManyWithWhereWithoutHandoffInput>;

    @Field(() => [CspShiftHandoffRequestScalarWhereInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestScalarWhereInput)
    deleteMany?: Array<CspShiftHandoffRequestScalarWhereInput>;
}
