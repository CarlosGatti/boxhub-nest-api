import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateWithoutRequestInput } from './csp-shift-handoff-request-create-without-request.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestCreateOrConnectWithoutRequestInput } from './csp-shift-handoff-request-create-or-connect-without-request.input';
import { CspShiftHandoffRequestCreateManyRequestInputEnvelope } from './csp-shift-handoff-request-create-many-request-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';

@InputType()
export class CspShiftHandoffRequestUncheckedCreateNestedManyWithoutRequestInput {

    @Field(() => [CspShiftHandoffRequestCreateWithoutRequestInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateWithoutRequestInput)
    create?: Array<CspShiftHandoffRequestCreateWithoutRequestInput>;

    @Field(() => [CspShiftHandoffRequestCreateOrConnectWithoutRequestInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateOrConnectWithoutRequestInput)
    connectOrCreate?: Array<CspShiftHandoffRequestCreateOrConnectWithoutRequestInput>;

    @Field(() => CspShiftHandoffRequestCreateManyRequestInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateManyRequestInputEnvelope)
    createMany?: CspShiftHandoffRequestCreateManyRequestInputEnvelope;

    @Field(() => [CspShiftHandoffRequestWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspShiftHandoffRequestWhereUniqueInput, 'id' | 'handoffId_requestId'>>;
}
