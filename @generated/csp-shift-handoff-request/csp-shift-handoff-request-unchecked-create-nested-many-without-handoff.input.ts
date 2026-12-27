import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateWithoutHandoffInput } from './csp-shift-handoff-request-create-without-handoff.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput } from './csp-shift-handoff-request-create-or-connect-without-handoff.input';
import { CspShiftHandoffRequestCreateManyHandoffInputEnvelope } from './csp-shift-handoff-request-create-many-handoff-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';

@InputType()
export class CspShiftHandoffRequestUncheckedCreateNestedManyWithoutHandoffInput {

    @Field(() => [CspShiftHandoffRequestCreateWithoutHandoffInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateWithoutHandoffInput)
    create?: Array<CspShiftHandoffRequestCreateWithoutHandoffInput>;

    @Field(() => [CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput)
    connectOrCreate?: Array<CspShiftHandoffRequestCreateOrConnectWithoutHandoffInput>;

    @Field(() => CspShiftHandoffRequestCreateManyHandoffInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateManyHandoffInputEnvelope)
    createMany?: CspShiftHandoffRequestCreateManyHandoffInputEnvelope;

    @Field(() => [CspShiftHandoffRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>>;
}
