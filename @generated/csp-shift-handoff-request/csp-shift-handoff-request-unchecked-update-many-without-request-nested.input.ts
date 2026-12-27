import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateWithoutRequestInput } from './csp-shift-handoff-request-create-without-request.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestCreateOrConnectWithoutRequestInput } from './csp-shift-handoff-request-create-or-connect-without-request.input';
import { CspShiftHandoffRequestUpsertWithWhereUniqueWithoutRequestInput } from './csp-shift-handoff-request-upsert-with-where-unique-without-request.input';
import { CspShiftHandoffRequestCreateManyRequestInputEnvelope } from './csp-shift-handoff-request-create-many-request-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffRequestWhereUniqueInput } from './csp-shift-handoff-request-where-unique.input';
import { CspShiftHandoffRequestUpdateWithWhereUniqueWithoutRequestInput } from './csp-shift-handoff-request-update-with-where-unique-without-request.input';
import { CspShiftHandoffRequestUpdateManyWithWhereWithoutRequestInput } from './csp-shift-handoff-request-update-many-with-where-without-request.input';
import { CspShiftHandoffRequestScalarWhereInput } from './csp-shift-handoff-request-scalar-where.input';

@InputType()
export class CspShiftHandoffRequestUncheckedUpdateManyWithoutRequestNestedInput {

    @Field(() => [CspShiftHandoffRequestCreateWithoutRequestInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateWithoutRequestInput)
    create?: Array<CspShiftHandoffRequestCreateWithoutRequestInput>;

    @Field(() => [CspShiftHandoffRequestCreateOrConnectWithoutRequestInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateOrConnectWithoutRequestInput)
    connectOrCreate?: Array<CspShiftHandoffRequestCreateOrConnectWithoutRequestInput>;

    @Field(() => [CspShiftHandoffRequestUpsertWithWhereUniqueWithoutRequestInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestUpsertWithWhereUniqueWithoutRequestInput)
    upsert?: Array<CspShiftHandoffRequestUpsertWithWhereUniqueWithoutRequestInput>;

    @Field(() => CspShiftHandoffRequestCreateManyRequestInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffRequestCreateManyRequestInputEnvelope)
    createMany?: CspShiftHandoffRequestCreateManyRequestInputEnvelope;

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

    @Field(() => [CspShiftHandoffRequestUpdateWithWhereUniqueWithoutRequestInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestUpdateWithWhereUniqueWithoutRequestInput)
    update?: Array<CspShiftHandoffRequestUpdateWithWhereUniqueWithoutRequestInput>;

    @Field(() => [CspShiftHandoffRequestUpdateManyWithWhereWithoutRequestInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestUpdateManyWithWhereWithoutRequestInput)
    updateMany?: Array<CspShiftHandoffRequestUpdateManyWithWhereWithoutRequestInput>;

    @Field(() => [CspShiftHandoffRequestScalarWhereInput], {nullable:true})
    @Type(() => CspShiftHandoffRequestScalarWhereInput)
    deleteMany?: Array<CspShiftHandoffRequestScalarWhereInput>;
}
