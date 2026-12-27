import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCreateWithoutRequestInput } from './csp-deescalation-request-event-create-without-request.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventCreateOrConnectWithoutRequestInput } from './csp-deescalation-request-event-create-or-connect-without-request.input';
import { CspDeescalationRequestEventUpsertWithWhereUniqueWithoutRequestInput } from './csp-deescalation-request-event-upsert-with-where-unique-without-request.input';
import { CspDeescalationRequestEventCreateManyRequestInputEnvelope } from './csp-deescalation-request-event-create-many-request-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { CspDeescalationRequestEventUpdateWithWhereUniqueWithoutRequestInput } from './csp-deescalation-request-event-update-with-where-unique-without-request.input';
import { CspDeescalationRequestEventUpdateManyWithWhereWithoutRequestInput } from './csp-deescalation-request-event-update-many-with-where-without-request.input';
import { CspDeescalationRequestEventScalarWhereInput } from './csp-deescalation-request-event-scalar-where.input';

@InputType()
export class CspDeescalationRequestEventUncheckedUpdateManyWithoutRequestNestedInput {

    @Field(() => [CspDeescalationRequestEventCreateWithoutRequestInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateWithoutRequestInput)
    create?: Array<CspDeescalationRequestEventCreateWithoutRequestInput>;

    @Field(() => [CspDeescalationRequestEventCreateOrConnectWithoutRequestInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateOrConnectWithoutRequestInput)
    connectOrCreate?: Array<CspDeescalationRequestEventCreateOrConnectWithoutRequestInput>;

    @Field(() => [CspDeescalationRequestEventUpsertWithWhereUniqueWithoutRequestInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventUpsertWithWhereUniqueWithoutRequestInput)
    upsert?: Array<CspDeescalationRequestEventUpsertWithWhereUniqueWithoutRequestInput>;

    @Field(() => CspDeescalationRequestEventCreateManyRequestInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateManyRequestInputEnvelope)
    createMany?: CspDeescalationRequestEventCreateManyRequestInputEnvelope;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventUpdateWithWhereUniqueWithoutRequestInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventUpdateWithWhereUniqueWithoutRequestInput)
    update?: Array<CspDeescalationRequestEventUpdateWithWhereUniqueWithoutRequestInput>;

    @Field(() => [CspDeescalationRequestEventUpdateManyWithWhereWithoutRequestInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventUpdateManyWithWhereWithoutRequestInput)
    updateMany?: Array<CspDeescalationRequestEventUpdateManyWithWhereWithoutRequestInput>;

    @Field(() => [CspDeescalationRequestEventScalarWhereInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventScalarWhereInput)
    deleteMany?: Array<CspDeescalationRequestEventScalarWhereInput>;
}
